import http from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export function createTaskServer(file = new URL('./data/tasks.json', import.meta.url)) {
  let queue = Promise.resolve();
  async function load() {
    try { return JSON.parse(await readFile(file, 'utf8')); }
    catch (error) { if (error.code === 'ENOENT') return []; throw error; }
  }
  async function save(tasks) {
    const target = file instanceof URL ? fileURLToPath(file) : file;
    await mkdir(dirname(target), { recursive: true });
    await writeFile(file, JSON.stringify(tasks, null, 2));
  }
  function json(res, code, data) {
    res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    res.end(JSON.stringify(data));
  }
  async function body(req) {
    let value = '';
    for await (const chunk of req) {
      value += chunk;
      if (Buffer.byteLength(value) > 4096) throw Object.assign(new Error('Solicitud demasiado grande'), { status: 413 });
    }
    try { return JSON.parse(value); }
    catch { throw Object.assign(new Error('JSON inválido'), { status: 400 }); }
  }
  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      if (url.pathname === '/api/tasks' && req.method === 'GET') {
        await queue;
        return json(res, 200, await load());
      }
      if (url.pathname.startsWith('/api/tasks') && ['POST', 'PATCH', 'DELETE'].includes(req.method)) {
        // Serialize mutations so concurrent updates do not overwrite each other.
        const operation = queue.then(async () => {
          const tasks = await load();
          if (url.pathname === '/api/tasks' && req.method === 'POST') {
            const input = await body(req);
            if (!input || typeof input.title !== 'string' || !input.title.trim() || input.title.length > 120) return json(res, 400, { error: 'Escribe un título de 1 a 120 caracteres.' });
            const task = { id: randomUUID(), title: input.title.trim(), done: false };
            tasks.push(task); await save(tasks); return json(res, 201, task);
          }
          const match = url.pathname.match(/^\/api\/tasks\/([a-f0-9-]+)$/);
          const task = match && tasks.find(item => item.id === match[1]);
          if (!task) return json(res, 404, { error: 'Tarea no encontrada.' });
          if (req.method === 'PATCH') {
            const input = await body(req);
            if (!input || typeof input.done !== 'boolean') return json(res, 400, { error: 'done debe ser booleano.' });
            task.done = input.done; await save(tasks); return json(res, 200, task);
          }
          await save(tasks.filter(item => item.id !== task.id)); return json(res, 200, { deleted: true });
        });
        queue = operation.catch(() => {});
        await operation; return;
      }
      const assets = { '/': ['index.html', 'text/html'], '/app.js': ['app.js', 'text/javascript'], '/style.css': ['style.css', 'text/css'] };
      const asset = req.method === 'GET' && assets[url.pathname];
      if (!asset) return json(res, 404, { error: 'Ruta no encontrada.' });
      const content = await readFile(new URL('./public/' + asset[0], import.meta.url));
      res.writeHead(200, { 'Content-Type': asset[1] + '; charset=utf-8', 'X-Content-Type-Options': 'nosniff' }); res.end(content);
    } catch (error) { json(res, error.status || 500, { error: error.status ? error.message : 'No se pudo completar la operación.' }); }
  });
}
if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const port = Number(process.env.PORT || 3000);
  createTaskServer().listen(port, '127.0.0.1', () => console.log(`Taskboard: http://localhost:${port}`));
}

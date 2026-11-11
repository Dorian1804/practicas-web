import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';
import { createTaskServer } from '../server.js';

test('CRUD, validación, concurrencia y persistencia', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'taskboard-'));
  const file = join(dir, 'tasks.json');
  let server = createTaskServer(file);
  async function start(){ server.listen(0,'127.0.0.1'); await once(server,'listening'); return 'http://127.0.0.1:' + server.address().port; }
  let base = await start();
  const api = (path='', method='GET', input) => fetch(base+'/api/tasks'+path,{method,headers:{'Content-Type':'application/json'},...(input===undefined?{}:{body:JSON.stringify(input)})});
  try {
    assert.deepEqual(await (await api()).json(),[]);
    assert.equal((await api('','POST',{title:' '})).status,400);
    assert.equal((await api('','POST',null)).status,400);
    const created = await Promise.all(Array.from({length:10},(_,i)=>api('','POST',{title:'Tarea '+i})));
    assert.ok(created.every(r=>r.status===201));
    const tasks=await (await api()).json(); assert.equal(tasks.length,10);
    assert.equal((await api('/'+tasks[0].id,'PATCH',{done:'sí'})).status,400);
    assert.equal((await api('/'+tasks[0].id,'PATCH',{done:true})).status,200);
    await new Promise(resolve=>server.close(resolve));
    server=createTaskServer(file); base=await start();
    const restored=await (await api()).json(); assert.equal(restored.length,10); assert.equal(restored[0].done,true);
    assert.equal((await api('/'+tasks[0].id,'DELETE')).status,200);
    assert.equal((await api()).status,200); assert.equal((await (await api()).json()).length,9);
    assert.equal((await api('/missing','DELETE')).status,404);
  } finally { await new Promise(resolve=>server.close(resolve)); await rm(dir,{recursive:true,force:true}); }
});

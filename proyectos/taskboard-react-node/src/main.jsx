import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  const [tasks, setTasks] = useState([]), [title, setTitle] = useState('');
  const [error, setError] = useState(''), [busy, setBusy] = useState(false), [filter, setFilter] = useState('all');
  async function request(path = '', options = {}) {
    const response = await fetch('/api/tasks' + path, { ...options, headers: { 'Content-Type': 'application/json' } });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Error de conexión');
    return result;
  }
  useEffect(() => { request().then(setTasks).catch(e => setError(e.message)); }, []);
  async function change(action) {
    setBusy(true); setError('');
    try { await action(); setTasks(await request()); }
    catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  return <main><header><span>REACT + NODE.JS</span><h1>Un espacio para tus pendientes.</h1><p>Organiza el siguiente paso, una tarea a la vez.</p></header>
    <form onSubmit={e => { e.preventDefault(); change(async () => { await request('', { method: 'POST', body: JSON.stringify({ title }) }); setTitle(''); }); }}>
      <label htmlFor="title">Nueva tarea</label><div className="row"><input id="title" value={title} onChange={e => setTitle(e.target.value)} maxLength={120} required placeholder="¿Qué quieres lograr?"/><button disabled={busy}>Agregar</button></div>
    </form>
    <nav aria-label="Filtrar tareas">{[['all','Todas'],['pending','Pendientes'],['done','Completadas']].map(([value,label]) => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>)}</nav>
    <p role="status">{tasks.filter(t => !t.done).length} pendientes de {tasks.length} tareas</p>{error && <p role="alert">{error}</p>}
    <ul>{tasks.filter(t => filter === 'all' || (filter === 'done' ? t.done : !t.done)).map(task => <li key={task.id}><label><input type="checkbox" checked={task.done} disabled={busy} onChange={() => change(() => request('/' + task.id, { method:'PATCH', body:JSON.stringify({ done:!task.done }) }))}/><span className={task.done ? 'done' : ''}>{task.title}</span></label><button disabled={busy} onClick={() => change(() => request('/' + task.id, { method:'DELETE' }))} aria-label={'Eliminar ' + task.title}>Eliminar</button></li>)}</ul>
    {!tasks.length && <p className="empty">Agrega tu primera tarea para comenzar.</p>}<footer>Proyecto de aprendizaje · Dorian Rivera</footer>
  </main>;
}
createRoot(document.getElementById('root')).render(<App/>);

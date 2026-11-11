const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM}=require('jsdom');

test('TaskFlow: create, persist, move and safely display a task title',()=>{
  const html=fs.readFileSync(path.join(__dirname,'../proyectos/taskflow-local/index.html'),'utf8');
  const dom=new JSDOM(html,{runScripts:'dangerously',url:'http://localhost/'});
  try{
    const {document,Event,localStorage}=dom.window;
    document.getElementById('task-title').value='<strong>Plan a rehearsal</strong>';
    document.getElementById('task-form').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));
    assert.equal(document.getElementById('count-pendiente').textContent,'1');
    const title=document.querySelector('.task-title');
    assert.equal(title.textContent,'<strong>Plan a rehearsal</strong>');
    assert.equal(title.querySelector('strong'),null);
    assert.equal(JSON.parse(localStorage.getItem('taskflow_tasks_json')).length,1);
    document.querySelector('button[title="Avanzar"]').click();
    assert.equal(document.getElementById('count-pendiente').textContent,'0');
    assert.equal(document.getElementById('count-progreso').textContent,'1');
    assert.equal(JSON.parse(localStorage.getItem('taskflow_tasks_json'))[0].estado,'progreso');
  }finally{dom.window.close();}
});

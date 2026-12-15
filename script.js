//DOM selection

const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-button');
const list = document.getElementById('todo-list');

//----------------------Functions--------------------

// load saved tasks from storage

const saved = localStorage.getItem('tools');
const todos = saved ? JSON.parse(saved) : [] ;

// saving tasks (array) to local storage

function saveTodos(){
   localStorage.setItem('todos',JSON.stringigy(todos));
}







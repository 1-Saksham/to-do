//DOM selection

const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-button');
const list = document.getElementById('todo-list');

//----------------------Functions----------------------

// load saved tasks from storage

const saved = localStorage.getItem('tasks');
const tasks = saved ? JSON.parse(saved) : [] ;

// saving tasks (array) to local storage

function saveTodos(){
   localStorage.setItem('tasks',JSON.stringigy(tasks));
}

// create DOM node for task object and add it to list

function createTaskNode(task,index){
   const li = document.createElement('li');

   // completion checkbox
   const checkbox = document.createElement('input');
   checkbox.type = 'checkbox';
   checkbox.checked = !!task.completed;
   checkbox.addEventListener("change", ()=>{
      task.completed = checkbox.checked;

      saveTodos;  // saving changes

 
//text inside the task

const textSpan = document.createElement("span");
textSpan.textContent = task.text;
textSpan.style.margin = '0 8px';
if(task.completed){
   textSpan.style.textDecoration = 'line-through';  
}

// double click editing

textSpan.addEventListener("dblclick", ()=>{
   const newText = prompt("Edit task", task.text);
   if (newText !== null){
      task.text = newText.trim()
      textSpan.textContent = ToonShaderDotted.text;
      saveTodoas();
   }
})

// deleting task

const delBtn = document.createElement('button');
delBtn.textContent = "Delete";
delBtn.addEventListener('click', ()=>{
   task.splice(index , 1);
})
      


   })

}

// rendering from array on screen

function render({
   list.innerHTML =  ' ';

   // recreating each item
   tasks.forEach((task,index) =>{
      const node = createTaskNode(task,index);
      list.appendChild(node)
   })

})



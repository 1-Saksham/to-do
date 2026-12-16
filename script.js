//DOM selection

const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-button');
const list = document.getElementById('todo-list');

//----------------------Functions----------------------

// load saved tasks from storage

const saved = localStorage.getItem('tasks');
const tasks = saved ? JSON.parse(saved) : [];

// saving tasks (array) to local storage

function saveTasks() {
   localStorage.setItem('tasks', JSON.stringify(tasks));
}

// create DOM node for task object and add it to list

function createTaskNode(task, index) {
   const li = document.createElement('li');
   // completion checkbox
   const checkbox = document.createElement('input');
   checkbox.type = 'checkbox';
   checkbox.checked = !!task.completed;
   checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      text.Span.style.textDecoration = task.completed ? 'line-through' : ""; // strike through

      saveTasks();  // saving changes
   });




   //text inside the task

   const textSpan = document.createElement("span");
   textSpan.textContent = task.text;
   textSpan.style.margin = '0 8px';
   if (task.completed) {
      textSpan.style.textDecoration = 'line-through';
   }

   // double click editing

   textSpan.addEventListener("dblclick", () => {
      const newText = prompt("Edit task", task.text);
      if (newText !== null) {
         task.text = newText.trim()
         textSpan.textContent = task.text;
         saveTasks();
      }
   })

   // deleting task

   const delBtn = document.createElement('button');
   delBtn.textContent = "Delete";
   delBtn.addEventListener('click', () => {
      tasks.splice(index, 1);
      render();
      saveTasks();
   })

   li.appendChild(checkbox);
   li.appendChild(textSpan);
   li.appendChild(delBtn);
   return li;

}

// rendering from array on screen

function render() {
   list.innerHTML = '';

   // recreating each item
   tasks.forEach((task, index) => {
      const node = createTaskNode(task, index);
      list.appendChild(node)
   })

}

//add tasks

function addTask() {
   const text = input.value.trim();
   if (!text) {
      return;
   }

   tasks.push({ text, completed: false });
   input.value = '';
   render();
   saveTasks();
}

addBtn.addEventListener("click", addTask);
input.addEventListener('keydown', (e) =>{
   if (e.key == 'Enter') {
      addTask();
   }
})
render();

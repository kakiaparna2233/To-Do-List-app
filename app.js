let todos =
JSON.parse(localStorage.getItem("todos"))
|| [];

let currentFilter = "all";

const form =
document.getElementById("todo-form");

const input =
document.getElementById("todo-input");

const list =
document.getElementById("todo-list");

const filterButtons =
document.querySelectorAll(".filter-btn");

function saveTodos(){

localStorage.setItem(
"todos",
JSON.stringify(todos)
);

}

function renderTodos(){

list.innerHTML = "";

let filteredTodos = todos;

if(currentFilter === "active"){

filteredTodos =
todos.filter(todo =>
!todo.completed);

}

if(currentFilter === "completed"){

filteredTodos =
todos.filter(todo =>
todo.completed);

}

filteredTodos.forEach(todo=>{

const li =
document.createElement("li");

if(todo.completed){

li.classList.add("completed");

}

li.innerHTML = `

<span>${todo.text}</span>

<div>

<button
data-action="toggle"
data-id="${todo.id}">
✓
</button>

<button
data-action="edit"
data-id="${todo.id}">
Edit
</button>

<button
data-action="delete"
data-id="${todo.id}">
Delete
</button>

</div>

`;

list.appendChild(li);

});

}

form.addEventListener(
"submit",
function(e){

e.preventDefault();

const text =
input.value.trim();

if(text==="") return;

todos.push({

id: Date.now(),

text:text,

completed:false

});

saveTodos();

renderTodos();

input.value="";

});

list.addEventListener(
"click",
function(e){

const action =
e.target.dataset.action;

const id =
Number(e.target.dataset.id);

if(action==="delete"){

todos =
todos.filter(todo =>
todo.id !== id);

saveTodos();

renderTodos();

}

if(action==="toggle"){

todos =
todos.map(todo =>

todo.id===id
? {
...todo,
completed:
!todo.completed
}
: todo

);

saveTodos();

renderTodos();

}

if(action==="edit"){

const todo =
todos.find(todo =>
todo.id===id);

const newText =
prompt(
"Edit Task",
todo.text
);

if(newText){

todo.text =
newText;

saveTodos();

renderTodos();

}

}

});

filterButtons.forEach(button=>{

button.addEventListener(
"click",
()=>{

filterButtons.forEach(btn=>
btn.classList.remove(
"active"
)
);

button.classList.add(
"active"
);

currentFilter =
button.dataset.filter;

renderTodos();

}
);

});

renderTodos();
let todoItemsContainer = document.getElementById("todoItemsContainer");
let addTodoButton = document.getElementById("addTodoButton");
let saveTodoButton = document.getElementById("saveTodoButton");
let clearCompleted = document.getElementById("clearCompleted");
let taskCount = document.getElementById("taskCount");

function getTodoListFromLocalStorage(){
let data = localStorage.getItem("todoList");
return data ? JSON.parse(data) : [];
}

let todoList = getTodoListFromLocalStorage();
let todosCount = todoList.length;

updateCount();

function updateCount(){
taskCount.textContent = todoList.length + " Tasks";
}

saveTodoButton.onclick=function(){
localStorage.setItem("todoList",JSON.stringify(todoList));
alert("Tasks Saved!");
};

function addTask(){

let input=document.getElementById("todoUserInput");
let text=input.value.trim();

if(text===""){
alert("Please enter a task");
return;
}

todosCount++;

let newTodo={
text:text,
uniqueNo:todosCount,
isChecked:false
};

todoList.push(newTodo);
createTodo(newTodo);

input.value="";
updateCount();
}

addTodoButton.onclick=addTask;

document.getElementById("todoUserInput").addEventListener("keypress",function(e){
if(e.key==="Enter"){
addTask();
}
});

function toggleStatus(id,labelId){

let label=document.getElementById(labelId);

label.classList.toggle("completed");

let todo=todoList.find(t=>"todo"+t.uniqueNo===id);

todo.isChecked=!todo.isChecked;

}

function deleteTodo(id){

let element=document.getElementById(id);
element.remove();

todoList=todoList.filter(t=>"todo"+t.uniqueNo!==id);

updateCount();

}

function createTodo(todo){

let todoId="todo"+todo.uniqueNo;
let labelId="label"+todo.uniqueNo;

let li=document.createElement("li");
li.id=todoId;

let checkbox=document.createElement("input");
checkbox.type="checkbox";
checkbox.checked=todo.isChecked;

checkbox.onclick=function(){
toggleStatus(todoId,labelId);
};

let label=document.createElement("span");
label.textContent=todo.text;
label.className="task-text";
label.id=labelId;

if(todo.isChecked){
label.classList.add("completed");
}

let del=document.createElement("i");
del.className="fas fa-trash delete";

del.onclick=function(){
deleteTodo(todoId);
};

li.appendChild(checkbox);
li.appendChild(label);
li.appendChild(del);

todoItemsContainer.appendChild(li);

}

clearCompleted.onclick=function(){

todoList=todoList.filter(todo=>!todo.isChecked);

todoItemsContainer.innerHTML="";

todoList.forEach(createTodo);

updateCount();

};

todoList.forEach(createTodo);
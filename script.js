const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Load tasks from localStorage on startup
document.addEventListener('DOMContentLoaded', getTodos);

addBtn.addEventListener('click', addTodo);

function addTodo() {
    if (input.value === "") return;

    const taskText = input.value;
    createTodoElement(taskText);
    saveLocalTodos(taskText);
    input.value = "";
}

function createTodoElement(text) {
    const li = document.createElement('li');
    li.innerHTML = `
        <span class="text">${text}</span>
        <div class="actions">
            <i class="fas fa-check" onclick="completeTodo(this)"></i>
            <i class="fas fa-trash" onclick="deleteTodo(this)"></i>
        </div>
    `;
    todoList.appendChild(li);
}

function completeTodo(el) {
    el.parentElement.parentElement.classList.toggle('completed');
}

function deleteTodo(el) {
    const todo = el.parentElement.parentElement;
    removeLocalTodos(todo.children[0].innerText);
    todo.remove();
}

// LOCAL STORAGE LOGIC
function saveLocalTodos(todo) {
    let todos = localStorage.getItem('todos') ? JSON.parse(localStorage.getItem('todos')) : [];
    todos.push(todo);
    localStorage.setItem('todos', JSON.stringify(todos));
}

function getTodos() {
    let todos = localStorage.getItem('todos') ? JSON.parse(localStorage.getItem('todos')) : [];
    todos.forEach(todo => createTodoElement(todo));
}

function removeLocalTodos(todo) {
    let todos = JSON.parse(localStorage.getItem('todos'));
    const todoIndex = todos.indexOf(todo);
    todos.splice(todoIndex, 1);
    localStorage.setItem('todos', JSON.stringify(todos));
}
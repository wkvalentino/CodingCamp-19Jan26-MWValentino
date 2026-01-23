// Temporary storage for todo items
let todos = [];

let editIndex = null;


// Function to add a new todo item
function addTodo() {
    const todoInput = document.getElementById('todo-input').value;
    const todoDate = document.getElementById('todo-date').value;

    if (todoInput === '' || todoDate === '') {
        alert('Please enter both a todo item and a due date.');
    } else {
        const newTodo = {
            todo: todoInput,
            date: todoDate,
        };

        todos.push(newTodo);

        document.getElementById('todo-input').value = '';
        document.getElementById('todo-date').value = '';

        // Re-render the todo list
        renderTodos();

    }
}

// Function to render the todo list
// Render table body ONLY
function renderTodos() {
    const todoList = document.getElementById('todo-list');

    // Jika kosong
    if (todos.length === 0) {
        todoList.innerHTML = `
            <tr>
                <td colspan="3" class="border p-2 text-center">
                    No todos available
                </td>
            </tr>
        `;
        return;
    }

    // Reset body
    todoList.innerHTML = '';

    todos.forEach((todo, index) => {
        todoList.innerHTML += `
            <tr>
                <td class="border p-2">${todo.todo}</td>
                <td class="border p-2">${todo.date}</td>
                <td class="border p-2">
                      <!-- Delete -->
                    <button 
                        type="button"
                        class="border rounded p-2 bg-red-500 text-white"
                        onclick="deleteTodo(${index})">
                        <span class="material-symbols-outlined">delete</span>
                    </button>

                    <!-- Edit -->
                    <button 
                        type="button"
                        class="border rounded p-2 bg-green-500 text-white"
                        onclick="editTodo(${index})">
                        <span class="material-symbols-outlined">edit</span>
                    </button>
                </td>
            </tr>
        `;
    });
}

// Delete one todo
function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}

// Function to delete all todo items
function deleteAllTodo() {
    todos = [];

    // Re-render the todo list
    renderTodos();
}

function editTodo(index) {
    editIndex = index;

    document.getElementById('edit-todo-input').value = todos[index].todo;
    document.getElementById('edit-todo-date').value = todos[index].date;

    document.getElementById('edit-section').classList.remove('hidden');
}

function updateTodo() {
    const newTodo = document.getElementById('edit-todo-input').value;
    const newDate = document.getElementById('edit-todo-date').value;

    if (newTodo === '' || newDate === '') {
        alert('Form tidak boleh kosong');
        return;
    }

    todos[editIndex].todo = newTodo;
    todos[editIndex].date = newDate;

    editIndex = null;
    document.getElementById('edit-section').classList.add('hidden');

    renderTodos();
}

function cancelEdit() {
    editIndex = null;
    document.getElementById('edit-section').classList.add('hidden');
}



// Function to filter todo items (not implemented yet)
function filterTodo() {

 }
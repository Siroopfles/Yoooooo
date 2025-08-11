document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');

    // Fetch and display todos
    const fetchTodos = async () => {
        const response = await fetch('/api/todos');
        const todos = await response.json();
        renderTodos(todos);
    };

    // Render todos
    const renderTodos = (todos) => {
        todoList.innerHTML = '';
        todos.forEach(todo => {
            const li = document.createElement('li');
            li.textContent = todo.text;
            li.dataset.id = todo.id;
            if (todo.completed) {
                li.classList.add('completed');
            }

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Verwijder';
            deleteBtn.classList.add('delete-btn');
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                deleteTodo(todo.id);
            });

            li.appendChild(deleteBtn);
            todoList.appendChild(li);
        });
    };

    // Add a new todo
    const addTodo = async (text) => {
        const response = await fetch('/api/todos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text })
        });
        if (response.ok) {
            fetchTodos();
        }
    };

    // Delete a todo
    const deleteTodo = async (id) => {
        const response = await fetch(`/api/todos/${id}`, {
            method: 'DELETE'
        });
        if (response.ok) {
            fetchTodos();
        }
    };

    // Event listeners
    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = todoInput.value.trim();
        if (text) {
            addTodo(text);
            todoInput.value = '';
        }
    });

    // Initial fetch
    fetchTodos();
});

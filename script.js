
document.addEventListener('DOMContentLoaded', () => {

    const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    // Load tasks from localStorage
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    function renderTasks() {
        taskList.innerHTML = '';

        tasks.forEach((task, index) => {

            const li = document.createElement('li');

            const span = document.createElement('span');
            span.textContent = task;

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.className = 'delete-btn';

            deleteBtn.addEventListener('click', () => {
                tasks.splice(index, 1);

                localStorage.setItem(
                    'tasks',
                    JSON.stringify(tasks)
                );

                renderTasks();
            });

            li.appendChild(span);
            li.appendChild(deleteBtn);

            taskList.appendChild(li);
        });
    }

    function addTask() {
        const task = taskInput.value.trim();

        if (task === '') {
            alert('Please enter a task!');
            return;
        }

        tasks.push(task);

        localStorage.setItem(
            'tasks',
            JSON.stringify(tasks)
        );

        taskInput.value = '';

        renderTasks();
    }

    addBtn.addEventListener('click', addTask);

    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    renderTasks();

});

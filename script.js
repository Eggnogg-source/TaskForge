// script.js
// Section 1: TODOs
// TODO: Register submissions from the user on the form.
// TODO: Determine the value of the data submitted and add it to a JavaScript array calle
// TODO: Call the render function to update the table with the new tasks.

// Section 2: App State Variables

let tasks = [];
const taskForm = document.getElementById('taskForm');
const taskTable = document.getElementById('taskTable');
const taskTableBody = document.getElementById('taskTableBody');

// Section 3: Event Listeners
function handleSubmission(event) {
    event.preventDefault();

    // TODO: get form inputs
    const taskName = document.getElementById('taskName').value;
    const taskDescription = document.getElementById('taskDescription').value;
    const taskDeadline = document.getElementById('taskDeadline').value;

    // TODO: validate input fields
    if (!taskName || !taskDeadline) {
        alert("Bro, you didn't even put anything in!");
        return;
    }
    
    // TODO: update the tasks array
    tasks.push({ name: taskName, description: taskDescription, deadline: taskDeadline });

    render();
}

function render() {
    taskTableBody.innerHTML = '';
    tasks.forEach((task, index) => {
        const tr = document.createElement('tr');
        tr.classList.add('row-enter');
        // force reflow to allow transition after insertion
        requestAnimationFrame(() => tr.classList.add('row-enter-active'));

        const nameCell = document.createElement('td');
        nameCell.textContent = task.name;
        if (task.completed) nameCell.classList.add('completed');

        const descCell = document.createElement('td');
        descCell.textContent = task.description;

        const dateCell = document.createElement('td');
        dateCell.textContent = task.deadline;

        const statusCell = document.createElement('td');
        statusCell.textContent = task.completed ? 'Done' : 'Open';

        const actionsCell = document.createElement('td');
        const completeBtn = document.createElement('button');
        completeBtn.textContent = task.completed ? 'Undo' : 'Complete';
        completeBtn.className = 'btn success';
        completeBtn.addEventListener('click', () => markTaskComplete(index));

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'btn danger';
        deleteBtn.style.marginLeft = '8px';
        deleteBtn.addEventListener('click', () => deleteTask(index, tr));

        actionsCell.appendChild(completeBtn);
        actionsCell.appendChild(deleteBtn);

        tr.appendChild(nameCell);
        tr.appendChild(descCell);
        tr.appendChild(dateCell);
        tr.appendChild(statusCell);
        tr.appendChild(actionsCell);
        taskTableBody.appendChild(tr);
    });
}

function markTaskComplete(index) {
    const task = tasks[index];
    if (!task) return;
    task.completed = !task.completed;
    render();
}

function deleteTask(index, rowEl) {
    if (!tasks[index]) return;
    if (rowEl) {
        rowEl.classList.add('row-exit');
        // allow transition
        requestAnimationFrame(() => rowEl.classList.add('row-exit-active'));
        setTimeout(() => {
            tasks.splice(index, 1);
            render();
        }, 350);
    } else {
        tasks.splice(index, 1);
        render();
    }
}

function init() {
    if (taskTableBody) taskTableBody.innerHTML = '';
    tasks = [];
    render();
}

taskForm.addEventListener('submit', handleSubmission);

init();
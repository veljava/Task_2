// DOM Elements Selection
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const taskCount = document.getElementById('taskCount');
const clearCompleted = document.getElementById('clearCompleted');
const filterBtns = document.querySelectorAll('.filter-btn');

// Task array to store all tasks
let tasks = [];
let currentFilter = 'all';

// Load tasks from localStorage on page load
document.addEventListener('DOMContentLoaded', () => {
    loadTasksFromStorage();
    renderTasks();
});

// Event Listener for Add Button
addBtn.addEventListener('click', addTask);

// Event Listener for Enter key on input
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Event Listener for Clear Completed button
clearCompleted.addEventListener('click', clearCompletedTasks);

// Event Listeners for Filter Buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        e.target.classList.add('active');
        // Set current filter
        currentFilter = e.target.dataset.filter;
        // Render tasks with filter
        renderTasks();
    });
});

// Function to Add Task
function addTask() {
    const taskText = taskInput.value.trim();
    
    // Validate input
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    // Create task object
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    // Add to tasks array
    tasks.push(task);

    // Clear input field
    taskInput.value = '';

    // Focus back on input
    taskInput.focus();

    // Save to localStorage
    saveTasksToStorage();

    // Render tasks
    renderTasks();
}

// Function to Render Tasks
function renderTasks() {
    // Clear the task list
    taskList.innerHTML = '';

    // Filter tasks based on current filter
    let filteredTasks = tasks;
    
    if (currentFilter === 'active') {
        filteredTasks = tasks.filter(task => !task.completed);
    } else if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(task => task.completed);
    }

    // Check if there are no tasks
    if (tasks.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    } else {
        emptyState.classList.add('hidden');
    }

    // Create and append task items
    filteredTasks.forEach(task => {
        const taskItem = createTaskElement(task);
        taskList.appendChild(taskItem);
    });

    // Update task count
    updateTaskCount();
}

// Function to Create Task Element
function createTaskElement(task) {
    // Create list item
    const li = document.createElement('li');
    li.className = 'task-item';
    li.dataset.id = task.id;
    
    if (task.completed) {
        li.classList.add('completed');
    }

    // Create checkbox
    const checkbox = document.createElement('div');
    checkbox.className = 'task-checkbox';
    if (task.completed) {
        checkbox.classList.add('checked');
    }

    // Create task text
    const taskText = document.createElement('span');
    taskText.className = 'task-text';
    taskText.textContent = task.text;

    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';

    // Event listener for checkbox (toggle complete)
    checkbox.addEventListener('click', () => toggleComplete(task.id));

    // Event listener for delete button
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    // Append elements to list item
    li.appendChild(checkbox);
    li.appendChild(taskText);
    li.appendChild(deleteBtn);

    return li;
}

// Function to Toggle Complete Status
function toggleComplete(id) {
    // Find the task
    const task = tasks.find(t => t.id === id);
    
    if (task) {
        // Toggle completed status
        task.completed = !task.completed;
        
        // Save to localStorage
        saveTasksToStorage();
        
        // Re-render tasks
        renderTasks();
    }
}

// Function to Delete Task
function deleteTask(id) {
    // Filter out the task to delete
    tasks = tasks.filter(t => t.id !== id);
    
    // Save to localStorage
    saveTasksToStorage();
    
    // Re-render tasks
    renderTasks();
}

// Function to Clear Completed Tasks
function clearCompletedTasks() {
    // Filter out completed tasks
    const completedCount = tasks.filter(t => t.completed).length;
    
    if (completedCount === 0) {
        alert('No completed tasks to clear!');
        return;
    }

    if (confirm(`Are you sure you want to delete ${completedCount} completed task(s)?`)) {
        tasks = tasks.filter(t => !t.completed);
        
        // Save to localStorage
        saveTasksToStorage();
        
        // Re-render tasks
        renderTasks();
    }
}

// Function to Update Task Count
function updateTaskCount() {
    const totalTasks = tasks.length;
    const activeTasks = tasks.filter(t => !t.completed).length;
    const completedTasks = tasks.filter(t => t.completed).length;

    if (currentFilter === 'all') {
        taskCount.textContent = `${totalTasks} task${totalTasks !== 1 ? 's' : ''}`;
    } else if (currentFilter === 'active') {
        taskCount.textContent = `${activeTasks} active task${activeTasks !== 1 ? 's' : ''}`;
    } else if (currentFilter === 'completed') {
        taskCount.textContent = `${completedTasks} completed task${completedTasks !== 1 ? 's' : ''}`;
    }
}

// Function to Save Tasks to localStorage
function saveTasksToStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Function to Load Tasks from localStorage
function loadTasksFromStorage() {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
}

// Event Delegation Example (Alternative approach for handling task events)
// Uncomment this section if you want to use event delegation instead
/*
taskList.addEventListener('click', (e) => {
    const taskItem = e.target.closest('.task-item');
    if (!taskItem) return;

    const taskId = parseInt(taskItem.dataset.id);

    if (e.target.classList.contains('task-checkbox')) {
        toggleComplete(taskId);
    } else if (e.target.classList.contains('delete-btn')) {
        deleteTask(taskId);
    }
});
*/

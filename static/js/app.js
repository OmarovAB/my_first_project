// API Base URL
const API_BASE_URL = '/api';

// State
let tasks = [];
let currentFilter = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    
    // Enter key to add task
    document.getElementById('taskInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
});

// Load tasks from API
async function loadTasks() {
    try {
        const response = await fetch(`${API_BASE_URL}/tasks`);
        if (response.ok) {
            tasks = await response.json();
            renderTasks();
        } else {
            // If API fails, use local storage as fallback
            tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
            renderTasks();
        }
    } catch (error) {
        console.error('Error loading tasks:', error);
        // Fallback to local storage
        tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        renderTasks();
    }
}

// Add new task
async function addTask() {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    
    if (!text) return;
    
    const newTask = {
        id: Date.now(),
        text: text,
        completed: false,
        created_at: new Date().toISOString()
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newTask)
        });
        
        if (response.ok) {
            const savedTask = await response.json();
            tasks.push(savedTask);
            input.value = '';
            renderTasks();
        } else {
            // Offline mode - save locally
            tasks.push(newTask);
            saveTasksLocally();
            input.value = '';
            renderTasks();
        }
    } catch (error) {
        console.error('Error adding task:', error);
        // Offline mode - save locally
        tasks.push(newTask);
        saveTasksLocally();
        input.value = '';
        renderTasks();
    }
}

// Toggle task completion
async function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    
    task.completed = !task.completed;
    
    try {
        const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ completed: task.completed })
        });
        
        if (!response.ok) {
            // Revert if API fails
            task.completed = !task.completed;
            saveTasksLocally();
        }
    } catch (error) {
        console.error('Error updating task:', error);
        saveTasksLocally();
    }
    
    renderTasks();
}

// Delete task
async function deleteTask(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            tasks = tasks.filter(t => t.id !== id);
            renderTasks();
        } else {
            // Offline mode - delete locally
            tasks = tasks.filter(t => t.id !== id);
            saveTasksLocally();
            renderTasks();
        }
    } catch (error) {
        console.error('Error deleting task:', error);
        // Offline mode - delete locally
        tasks = tasks.filter(t => t.id !== id);
        saveTasksLocally();
        renderTasks();
    }
}

// Filter tasks
function filterTasks(filter) {
    currentFilter = filter;
    
    // Update button styles
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.dataset.filter === filter) {
            btn.classList.add('bg-purple-100', 'text-purple-700');
            btn.classList.remove('text-gray-500');
        } else {
            btn.classList.remove('bg-purple-100', 'text-purple-700');
            btn.classList.add('text-gray-500');
        }
    });
    
    renderTasks();
}

// Render tasks
function renderTasks() {
    const tasksList = document.getElementById('tasksList');
    const emptyState = document.getElementById('emptyState');
    
    // Filter tasks
    let filteredTasks = tasks;
    if (currentFilter === 'active') {
        filteredTasks = tasks.filter(t => !t.completed);
    } else if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(t => t.completed);
    }
    
    // Show empty state or tasks
    if (filteredTasks.length === 0) {
        tasksList.innerHTML = '';
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        tasksList.innerHTML = filteredTasks.map(task => `
            <div class="task-item bg-gray-50 rounded-2xl p-4 flex items-center gap-4 animate-slide-in ${task.completed ? 'task-completed' : ''}">
                <input 
                    type="checkbox" 
                    class="checkbox-custom" 
                    ${task.completed ? 'checked' : ''} 
                    onchange="toggleTask(${task.id})"
">
                <span class="task-text flex-1 text-gray-700">${escapeHtml(task.text)}</span>
                <button 
                    onclick="deleteTask(${task.id})" 
                    class="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </div>
        `).join('');
    }
    
    // Update stats
    updateStats();
}

// Update statistics
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    
    document.getElementById('totalTasks').textContent = `Всего: ${total}`;
    document.getElementById('completedTasks').textContent = `Выполнено: ${completed}`;
}

// Save tasks to local storage (fallback)
function saveTasksLocally() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

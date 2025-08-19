const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Load tasks from LocalStorage on page load
window.addEventListener('DOMContentLoaded', () => {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.forEach(addTaskToDOM);
});

// Add new task when clicking the button
addBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if (!text) return alert('Please enter a task');
  addTaskToDOM(text);
  saveTask(text);
  taskInput.value = '';
});

function addTaskToDOM(text) {
  const li = document.createElement('li');
  li.textContent = text;
  
  // Delete button
  const delBtn = document.createElement('button');
  delBtn.textContent = 'Delete';
  delBtn.style.marginLeft = '10px';
  delBtn.addEventListener('click', () => {
    taskList.removeChild(li);
    removeTask(text);
  });
  
  li.appendChild(delBtn);
  taskList.appendChild(li);
}

function saveTask(text) {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push(text);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function removeTask(text) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks = tasks.filter(t => t !== text);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

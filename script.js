// --- 1. THE UI BUILDER (The "Task Creator") ---
function addTaskToUI(text, isDone = false) {
    let list = document.getElementById('taskList');
    let li = document.createElement('li');

    // Create the structure: Checkbox + Text + Delete Button
    li.innerHTML = `
        <input type="checkbox" class="task-check" ${isDone ? 'checked' : ''}>
        <span class="task-text">${text}</span>
        <button class="del-btn">X</button>
    `;

    // Apply the "scratch" look immediately if it was saved as done
    if (isDone) {
        li.style.textDecoration = "line-through";
        li.style.color = "gray";
    }

    // A. Checkbox Logic (Scratching + Saving + Counting)
    let checkbox = li.querySelector('.task-check');
    checkbox.onclick = function() {
        li.style.textDecoration = checkbox.checked ? "line-through" : "none";
        li.style.color = checkbox.checked ? "gray" : "black";
        saveToMemory(); 
        updateCounter(); 
    };

    // B. Delete Logic
    li.querySelector('.del-btn').onclick = function() {
        li.remove();
        saveToMemory();
        updateCounter();
    };

    list.appendChild(li);
}

// --- 2. THE MAIN "ADD" LOGIC ---
function handleAdd() {
    let input = document.getElementById('taskInput');
    if (input && input.value.trim() !== "") {
        addTaskToUI(input.value.trim());
        saveToMemory();
        updateCounter();
        input.value = ""; 
    }
}

// --- 3. THE SMART COUNTER (Active Tasks Only) ---
function updateCounter() {
    let countBox = document.getElementById('taskCount');
    let allItems = document.querySelectorAll('#taskList li');
    
    let activeCount = 0;
    allItems.forEach(li => {
        let checkbox = li.querySelector('.task-check');
        if (checkbox && !checkbox.checked) {
            activeCount++;
        }
    });

    if (countBox) {
        countBox.textContent = "Tasks remaining: " + activeCount;
    }
}

// --- 4. THE BRAIN (Saving & Loading) ---
function saveToMemory() {
    let tasks = [];
    document.querySelectorAll('#taskList li').forEach(li => {
        let text = li.querySelector('.task-text').textContent;
        let isDone = li.querySelector('.task-check').checked;
        tasks.push({ text: text, done: isDone });
    });
    localStorage.setItem('myTasks', JSON.stringify(tasks));
}

window.onload = function() {
    let saved = JSON.parse(localStorage.getItem('myTasks')) || [];
    saved.forEach(taskObj => addTaskToUI(taskObj.text, taskObj.done));
    updateCounter();

    // CONNECT THE BUTTONS AFTER LOADING
    document.getElementById('addBtn').onclick = handleAdd;
    document.getElementById('taskInput').onkeydown = function(e) {
        if (e.key === "Enter") handleAdd();
    };
    document.getElementById('clearBtn').onclick = function() {
        document.getElementById('taskList').innerHTML = "";
        localStorage.removeItem('myTasks');
        updateCounter();
    };
};
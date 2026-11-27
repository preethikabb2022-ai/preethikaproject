
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const emptyMessage = document.getElementById("emptyMessage");

const progressBar = document.getElementById("progressBar");
const progressNumber = document.getElementById("progressNumber");
const progressText = document.getElementById("progressText");

const filterButtons = document.querySelectorAll(".filter");

// Load saved tasks
let tasks = [];

try {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    tasks = Array.isArray(savedTasks) ? savedTasks : [];
} catch {
    tasks = [];
}

let currentFilter = "all";
let editId = null;

// Show date and greeting
function showDate() {

    const today = new Date();

    document.getElementById("todayDate").textContent =
        today.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    const hour = today.getHours();

    let greeting = "A fresh start, a new day, a new chance.";

    if (hour < 12) {
        greeting = "Good morning! Make today count. ☀️";
    } else if (hour < 17) {
        greeting = "Good afternoon! Keep going. 🌷";
    } else {
        greeting = "Good evening! You're doing great. 🌙";
    }

    document.getElementById("greeting").textContent = greeting;
}

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update progress
function updateProgress() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    progressBar.style.width = percentage + "%";

    progressNumber.textContent = percentage + "%";

    progressText.textContent = total === 0
        ? "Let's get things done!"
        : `${completed} of ${total} tasks completed`;
}

// Display tasks
function renderTasks() {

    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = "task-item";
        li.dataset.id = task.id;

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <input type="checkbox"
                class="complete-btn"
                aria-label="Mark task completed"
                ${task.completed ? "checked" : ""}>

            <span class="task-text"></span>

            <div class="actions">
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </div>
        `;

        li.querySelector(".task-text").textContent = task.text;

        taskList.appendChild(li);
    });

    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    taskCount.textContent =
        `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;

    updateProgress();
}

// Add or update task
function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    if (editId !== null) {

        tasks = tasks.map(task =>
            task.id === editId
                ? { ...task, text: text }
                : task
        );

        editId = null;
        addBtn.textContent = "+ Add Task";

    } else {

        tasks.push({
            id: Date.now(),
            text: text,
            completed: false
        });
    }

    taskInput.value = "";

    saveTasks();
    renderTasks();
}

// Add button
addBtn.addEventListener("click", addTask);

// Enter key
taskInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {
        addTask();
    }
});

// Event delegation: edit and delete
taskList.addEventListener("click", event => {

    const li = event.target.closest(".task-item");

    if (!li) return;

    const id = Number(li.dataset.id);

    // Edit task
    if (event.target.classList.contains("edit-btn")) {

        const task = tasks.find(task => task.id === id);

        if (!task) return;

        taskInput.value = task.text;
        editId = id;

        addBtn.textContent = "Update Task";

        taskInput.focus();
    }

    // Delete task
    if (event.target.classList.contains("delete-btn")) {

        tasks = tasks.filter(task => task.id !== id);

        if (editId === id) {
            editId = null;
            taskInput.value = "";
            addBtn.textContent = "+ Add Task";
        }

        saveTasks();
        renderTasks();
    }
});

// Complete or uncomplete task
taskList.addEventListener("change", event => {

    if (event.target.classList.contains("complete-btn")) {

        const li = event.target.closest(".task-item");
        const id = Number(li.dataset.id);

        tasks = tasks.map(task =>
            task.id === id
                ? { ...task, completed: event.target.checked }
                : task
        );

        saveTasks();
        renderTasks();
    }
});

// Filter functionality
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        renderTasks();
    });
});

// Initial application setup
showDate();
renderTasks();

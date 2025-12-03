const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const timeInput = document.getElementById("timeInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filterBtn");

window.onload = () => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    saved.forEach(t => addTaskToUI(t.text, t.completed, t.date, t.time));
};

addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    const date = dateInput.value;
    const time = timeInput.value;

    if (!text || !date || !time) return alert("Please fill all fields.");

    addTaskToUI(text, false, date, time);
    saveTask(text, false, date, time);
    taskInput.value = ""; m,ln
    dateInput.value = "";
    timeInput.value = "";
});

function addTaskToUI(text, completed, date, time) {
    const li = document.createElement("li");
    if (completed) li.classList.add("completed");

    li.innerHTML = `
        <div class="task-info">
            <input type="checkbox" class="check" ${completed ? "checked" : ""}>
            <span>${text}</span>
            <div class="date-time">📅 ${date} &nbsp; ⏰ ${time}</div>
        </div>

        <button class="deleteBtn">Delete</button>
    `;

    taskList.appendChild(li);

    li.querySelector(".check").addEventListener("change", () => {
        li.classList.toggle("completed");
        updateTaskStatus(text);
        applyFilter();
    });

    li.querySelector(".deleteBtn").addEventListener("click", () => {
        removeTask(text);
        li.remove();
    });
}

function saveTask(text, completed, date, time) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({ text, completed, date, time });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTaskStatus(text) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.map(t =>
        t.text === text ? { ...t, completed: !t.completed } : t
    );
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function removeTask(text) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(t => t.text !== text);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".active").classList.remove("active");
        btn.classList.add("active");
        applyFilter();
    });
});

function applyFilter() {
    const filter = document.querySelector(".active").dataset.filter;
    const items = document.querySelectorAll("li");

    items.forEach(li => {
        if (filter === "all") li.style.display = "flex";
        else if (filter === "completed") li.style.display = li.classList.contains("completed") ? "flex" : "none";
        else li.style.display = li.classList.contains("completed") ? "none" : "flex";
    });
}



const API = "http://localhost:5000/api/checklist";
const checklist = JSON.parse(localStorage.getItem("checklist"));

if (!checklist) {
    alert("No checklist found.");
    window.location.href = "index.html";
} else {
    displayTasks();
    getProgress();
}

function displayTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    checklist.tasks.forEach((task, index) => {
        const item = document.createElement("div");
        item.className = "task";
        item.innerHTML = `
            <div class="task-left">
                <input type="checkbox" ${task.completed ? "checked" : ""}>
                <span class="task-title"></span>
            </div>
            <div>
                <button class="edit-btn">Edit</button>
                <button class="edit-btn delete-btn">Delete</button>
            </div>
        `;

        item.querySelector(".task-title").textContent = `${index + 1}. ${task.title}`;
        item.querySelector("input").onchange = e => updateTask(task._id, e.target.checked);
        item.querySelector(".edit-btn").onclick = () => editTask(task._id, task.title);
        item.querySelector(".delete-btn").onclick = () => deleteTask(task._id);

        taskList.appendChild(item);
    });
}

// Send a change to the server, then refresh the screen
async function saveChange(path, method, body) {
    try {
        const response = await fetch(`${API}/${checklist._id}/task${path}`, {
            method,
            headers: { "Content-Type": "application/json" },
            body: body ? JSON.stringify(body) : undefined
        });
        const data = await response.json();

        if (response.ok) {
            checklist.tasks = data.checklist.tasks;
            localStorage.setItem("checklist", JSON.stringify(checklist));
            getProgress();
        } else {
            alert(data.message);
        }
    } catch (error) {
        alert("Unable to connect to the server.");
    }

    displayTasks();
}

function updateTask(taskId, completed) {
    saveChange(`/${taskId}`, "PUT", { completed });
}

function addTask() {
    const title = prompt("Enter the new task:");

    if (title && title.trim()) {
        saveChange("", "POST", { title: title.trim() });
    }
}

function editTask(taskId, oldTitle) {
    const title = prompt("Enter the new task title:", oldTitle);

    if (title && title.trim()) {
        saveChange(`/${taskId}/edit`, "PUT", { title: title.trim() });
    }
}

function deleteTask(taskId) {
    if (confirm("Delete this task?")) {
        saveChange(`/${taskId}`, "DELETE");
    }
}

async function getProgress() {
    try {
        const response = await fetch(`${API}/${checklist._id}/progress`);
        const data = await response.json();

        if (!response.ok) return;

        ["totalTasks", "completedTasks", "remainingTasks", "progressPercentage"]
            .forEach(id => document.getElementById(id).textContent = data[id]);

        document.getElementById("progressBarFill").style.width =
            data.progressPercentage + "%";
    } catch (error) {
        console.error("Error fetching progress:", error);
    }
}

function goBack() {
    window.location.href = "index.html";
}
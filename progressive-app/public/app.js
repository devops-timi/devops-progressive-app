const taskList = document.getElementById("taskList");
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const envSpan = document.getElementById("env");

async function loadEnv() {
  const res = await fetch("/health");
  const data = await res.json();
  envSpan.textContent = data.environment;
}

async function loadTasks() {
  const res = await fetch("/api/tasks");
  const tasks = await res.json();

  taskList.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task.title;
    if (task.completed) li.classList.add("completed");

    li.addEventListener("click", async () => {
      await fetch(`/api/tasks/${task.id}`, { method: "PUT" });
      loadTasks();
    });

    li.addEventListener("contextmenu", async (e) => {
      e.preventDefault();
      await fetch(`/api/tasks/${task.id}`, { method: "DELETE" });
      loadTasks();
    });

    taskList.appendChild(li);
  });
}

taskForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: taskInput.value })
  });

  taskInput.value = "";
  loadTasks();
});

loadEnv();
loadTasks();

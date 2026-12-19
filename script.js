const form = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const priorityInput = document.querySelector("#priorityInput");
const taskList = document.querySelector("#taskList");
const searchInput = document.querySelector("#taskSearch");
const emptyState = document.querySelector("#emptyState");
const announcement = document.querySelector("#taskAnnouncement");
const filterButtons = document.querySelectorAll(".filter");
const themeToggle = document.querySelector("#themeToggle");

let tasks = [
  { id: 1, title: "Review this week's learning goals", priority: "High", completed: false },
  { id: 2, title: "Organise project folder", priority: "Normal", completed: true },
  { id: 3, title: "Practise JavaScript accessibility", priority: "Low", completed: false }
];
let activeFilter = "all";

function updateSummary() {
  const completed = tasks.filter(task => task.completed).length;
  document.querySelector("#totalTasks").textContent = tasks.length;
  document.querySelector("#completedTasks").textContent = completed;
  document.querySelector("#pendingTasks").textContent = tasks.length - completed;
  document.querySelector("#progressValue").textContent = tasks.length
    ? Math.round((completed / tasks.length) * 100) : 0;
}

function renderTasks() {
  const query = searchInput.value.trim().toLowerCase();
  const visible = tasks.filter(task => {
    const filterMatch = activeFilter === "all" ||
      (activeFilter === "active" && !task.completed) ||
      (activeFilter === "completed" && task.completed);
    return filterMatch && task.title.toLowerCase().includes(query);
  });

  taskList.replaceChildren();
  emptyState.hidden = visible.length > 0;

  visible.forEach(task => {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " done" : ""}`;

    const check = document.createElement("button");
    check.type = "button";
    check.className = "task-check";
    check.textContent = task.completed ? "✓" : "";
    check.setAttribute("aria-label", `${task.completed ? "Mark active" : "Complete"}: ${task.title}`);
    check.setAttribute("aria-pressed", String(task.completed));
    check.addEventListener("click", () => {
      task.completed = !task.completed;
      announcement.textContent = `${task.title} ${task.completed ? "completed" : "marked active"}.`;
      renderTasks();
    });

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const priority = document.createElement("span");
    priority.className = "task-priority";
    priority.textContent = task.priority;

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-button";
    remove.textContent = "Delete";
    remove.setAttribute("aria-label", `Delete task: ${task.title}`);
    remove.addEventListener("click", () => {
      tasks = tasks.filter(entry => entry.id !== task.id);
      announcement.textContent = `Deleted task: ${task.title}.`;
      renderTasks();
    });

    item.append(check, title, priority, remove);
    taskList.append(item);
  });
  updateSummary();
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) {
    taskInput.setCustomValidity("Please enter a task name.");
    taskInput.reportValidity();
    return;
  }
  taskInput.setCustomValidity("");
  tasks.unshift({
    id: Date.now(),
    title,
    priority: priorityInput.value,
    completed: false
  });
  form.reset();
  announcement.textContent = `Added task: ${title}.`;
  renderTasks();
  taskInput.focus();
});

taskInput.addEventListener("input", () => taskInput.setCustomValidity(""));
searchInput.addEventListener("input", renderTasks);

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(item => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderTasks();
  });
});

themeToggle.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.querySelector(".theme-label").textContent = dark ? "Light mode" : "Dark mode";
});

const today = new Date();
document.querySelector("#dateLabel").textContent = new Intl.DateTimeFormat("en", {
  weekday: "long", day: "numeric", month: "long", year: "numeric"
}).format(today);
document.querySelector("#year").textContent = today.getFullYear();
renderTasks();

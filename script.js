const taskForm = document.querySelector("#taskForm");
const taskTitle = document.querySelector("#taskTitle");
const taskSubject = document.querySelector("#taskSubject");
const taskPriority = document.querySelector("#taskPriority");
const taskList = document.querySelector("#taskList");
const emptyState = document.querySelector("#emptyState");
const progressText = document.querySelector("#progressText");
const progressPercent = document.querySelector("#progressPercent");
const progressBar = document.querySelector("#progressBar");
const progressBarWrap = document.querySelector("#progressBarWrap");
const themeToggle = document.querySelector("#themeToggle");

const TASKS_KEY = "anubha-study-planner-tasks";
const THEME_KEY = "anubha-portfolio-theme";

const starterTasks = [
  { id: crypto.randomUUID(), title: "Practise HTML and CSS layout", subject: "Web development", priority: "High", done: false },
  { id: crypto.randomUUID(), title: "Revise JavaScript basics", subject: "JavaScript", priority: "Medium", done: false },
  { id: crypto.randomUUID(), title: "Push one small project to GitHub", subject: "Git & GitHub", priority: "Medium", done: true }
];

function loadTasks() {
  try {
    const saved = localStorage.getItem(TASKS_KEY);
    return saved ? JSON.parse(saved) : starterTasks;
  } catch {
    return starterTasks;
  }
}

let tasks = loadTasks();

function saveTasks() {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item${task.done ? " done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", `Mark ${task.title} as complete`);
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const details = document.createElement("div");
    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const meta = document.createElement("span");
    meta.className = "task-meta";
    meta.textContent = task.subject || "General study";

    details.append(title, meta);

    const priority = document.createElement("span");
    priority.className = "priority";
    priority.textContent = task.priority;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-task";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${task.title}`);
    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter((entry) => entry.id !== task.id);
      saveTasks();
      renderTasks();
    });

    item.append(checkbox, details, priority, deleteButton);
    taskList.append(item);
  });

  const completed = tasks.filter((task) => task.done).length;
  const percent = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  progressText.textContent = `${completed} of ${tasks.length} tasks complete`;
  progressPercent.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
  progressBarWrap.setAttribute("aria-valuenow", String(percent));
  emptyState.hidden = tasks.length !== 0;
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = taskTitle.value.trim();
  if (!title) return;

  tasks.unshift({
    id: crypto.randomUUID(),
    title,
    subject: taskSubject.value.trim(),
    priority: taskPriority.value,
    done: false
  });

  saveTasks();
  renderTasks();
  taskForm.reset();
  taskPriority.value = "Medium";
  taskTitle.focus();
});

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
  localStorage.setItem(THEME_KEY, theme);
}

applyTheme(localStorage.getItem(THEME_KEY) || "light");

themeToggle.addEventListener("click", () => {
  applyTheme(document.body.classList.contains("dark") ? "light" : "dark");
});

renderTasks();

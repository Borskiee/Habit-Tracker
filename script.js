// Variables
const iconBar = document.querySelector(".popup");
const closeIconBar = document.querySelector(".close-btn");
const icons = document.querySelectorAll(".icon");
const taskInput = document.querySelector(".add-task");
const addBtn = document.querySelector(".add-button");
const taskList = document.querySelector(".task-list");

// Track which button is being edited
let activeIconBtn = null;

// Attach click listener to any task button
function attachIconButtonListener(button) {
  button.addEventListener("click", () => {
    activeIconBtn = button;
    iconBar.classList.remove("hidden");
  });
}

// Attach listener to existing task buttons
document.querySelectorAll(".icon-btn").forEach(btn => attachIconButtonListener(btn));

// Close popup
closeIconBar.addEventListener("click", () => {
  iconBar.classList.add("hidden");
});

// Handle icon selection
icons.forEach(icon => {
  icon.addEventListener("click", () => {
    if (!activeIconBtn) return;
    activeIconBtn.innerHTML = icon.querySelector("i").outerHTML;
    activeIconBtn.style.backgroundColor = icon.dataset.color;
    iconBar.classList.add("hidden");
  });
});

// Add new task
addBtn.addEventListener("click", () => {
  const taskName = taskInput.value.trim();
  if (!taskName) return;

  const taskHTML = `
    <div class="task">
      <button class="icon-btn"><i class="fa-brands fa-web-awesome"></i></button>
      <div class="name-progress">
        <span class="task-name">${taskName}</span>
        <span class="task-progress">0 / 5 km</span>
      </div>
      <button class="task-button">✔ +1</button>
    </div>
    <div class="task-gray-bar"></div>
  `;

  // Insert new task
  taskList.insertAdjacentHTML("beforeend", taskHTML);

  // Grab the **last .task** element, not the gray bar
  const newTask = taskList.querySelectorAll(".task");
  const newTaskBtn = newTask[newTask.length - 1].querySelector(".icon-btn");

  // Attach click listener
  attachIconButtonListener(newTaskBtn);

  taskInput.value = "";
});

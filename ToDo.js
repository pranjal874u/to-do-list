const inputEle = document.getElementById("input");
const addBtn = document.getElementById("addBtn");
const taskBox = document.querySelector(".taskContainer");
const deleteAllBtn = document.getElementById("deleteBtn");

addBtn.addEventListener("click", function () {
  const task = inputEle.value.trim();
  if (task === "") return;

  inputEle.value = "";

  const taskContainer = document.createElement("div");
  taskContainer.classList.add("task");

  taskContainer.innerHTML = `
    <div class="tick"></div>
    <p class="taskText">${task}</p>
    <svg class="dltBtn" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M17 6H22V8H20V21C20 21.5523 19.5523 22 19 22H5C4.44772 22 4 21.5523 4 21V8H2V6H7V3C7 2.44772 7.44772 2 8 2H16C16.5523 2 17 2.44772 17 3V6ZM18 8H6V20H18V8ZM9 11H11V17H9V11ZM13 11H15V17H13V11ZM9 4V6H15V4H9Z"></path>
    </svg>
  `;

  const tickBtn = taskContainer.querySelector(".tick");
  const taskText = taskContainer.querySelector(".taskText");

  // ✔ Tick button event
  tickBtn.addEventListener("click", () => {
    tickBtn.classList.toggle("completed");
    taskText.classList.toggle("completedText");

    if (tickBtn.classList.contains("completed")) {
      tickBtn.textContent = "✔";
    } else {
      tickBtn.textContent = "";
    }
  });

  // ✔ Delete button event
  const deleteBtn = taskContainer.querySelector(".dltBtn");
  deleteBtn.addEventListener("click", () => {
    taskContainer.remove();
  });

  taskBox.appendChild(taskContainer);

});


 // Delete all button
  deleteAllBtn.addEventListener("click" ,() =>{
    taskBox.innerHTML= "";
  });
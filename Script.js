
// 1. SELECT HTML ELEMENTS

const taskInput = document.getElementById("task-input");
const addButton = document.getElementById("add-button");
const taskList = document.getElementById("task-list");


// 2. ADD A NEW TASK

function addTask(taskText = taskInput.value.trim(), isCompleted = false) {

    const task = taskText.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    // Task content
    const taskContent = document.createElement("div");
    taskContent.className = "task-content";

    // Check circle
    const checkCircle = document.createElement("span");
    checkCircle.className = "check-circle";

    // Task text
    const taskTextElement = document.createElement("span");
    taskTextElement.className = "task-text";
    taskTextElement.textContent = task;

    taskContent.appendChild(checkCircle);
    taskContent.appendChild(taskTextElement);

    // Restore completed status
    if (isCompleted) {
        li.classList.add("completed");
    }

    // Mark task as completed
    taskContent.addEventListener("click", function() {
        li.classList.toggle("completed");
        saveTasks();
    });

    // Delete button
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.innerHTML = "&times;";
    deleteButton.setAttribute("aria-label", "Delete task");

    deleteButton.addEventListener("click", function() {
        li.remove();
        saveTasks();
    });

    li.appendChild(taskContent);
    li.appendChild(deleteButton);

    taskList.appendChild(li);

    // Clear input only when adding a new task
    if (taskText === taskInput.value.trim()) {
        taskInput.value = "";
    }

    saveTasks();
}


// 3. ADD BUTTON CLICK

addButton.addEventListener("click", function() {
    addTask();
});


// 4. ADD TASK USING ENTER KEY

taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});


// 5. SAVE TASKS IN LOCAL STORAGE

function saveTasks() {

    const tasks = [];

    document.querySelectorAll("#task-list li").forEach(function(li) {

        tasks.push({
            text: li.querySelector(".task-text").textContent,
            completed: li.classList.contains("completed")
        });

    });

    localStorage.setItem("myTasks", JSON.stringify(tasks));
}


// 6. LOAD SAVED TASKS

function loadTasks() {

    const savedTasks = JSON.parse(
        localStorage.getItem("myTasks") || "[]"
    );

    savedTasks.forEach(function(task) {

        addTask(task.text, task.completed);

    });

}


// 7. RUN WHEN PAGE LOADS

loadTasks();

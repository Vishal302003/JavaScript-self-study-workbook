//Task 8: Save the To-Do in localStorage (tasks stay after refresh) and add All / Done /Pending filter buttons.

const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");

const allBtn = document.querySelector("#allBtn");
const doneBtn = document.querySelector("#doneBtn");
const pendingBtn = document.querySelector("#pendingBtn");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";


function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function displayTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "done") {
        filteredTasks = tasks.filter(task => task.completed);
    }
    else if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    filteredTasks.forEach(task => {

        let li = document.createElement("li");
        li.textContent = task.text;

        if (task.completed) {
            li.classList.add("list1");
        }

        
        li.addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
        });

       
        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";

        delBtn.addEventListener("click", (event) => {
            event.stopPropagation();

            tasks = tasks.filter(t => t.id !== task.id);

            saveTasks();
            displayTasks();
        });

        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
}


addBtn.addEventListener("click", () => {

    let text = taskInput.value.trim();

    if (text === "") {
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    saveTasks();
    displayTasks();

    taskInput.value = "";
});

allBtn.addEventListener("click", () => {
    currentFilter = "all";
    displayTasks();
});


doneBtn.addEventListener("click", () => {
    currentFilter = "done";
    displayTasks();
});


pendingBtn.addEventListener("click", () => {
    currentFilter = "pending";
    displayTasks();
});


displayTasks();




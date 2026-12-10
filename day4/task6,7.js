//Task 6: To-Do List: type a task, click "Add" to add it to the list, and each item has a"Delete" button. (Hint: createElement , appendChild , remove )
const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");

addBtn.addEventListener("click", () => {
    let text = taskInput.value.trim();
    if(text===""){
        return;
    }
    let li = document.createElement("li");
    li.textContent = text;

    const delBtn = document.createElement("button");
    delBtn.textContent="Delete";
    delBtn.addEventListener("click",() => li.remove());

    li.appendChild(delBtn);
    taskList.appendChild(li);
    taskInput.value="";

//Task 7: In the To-Do, click a task to mark it done (line-through) using classList.toggle 
    li.addEventListener("click",() => {
       li.classList.toggle("list1");
    })
})



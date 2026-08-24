const input = document.getElementById("taskInput")
const button = document.getElementById("addBtn")
const list = document.getElementById("taskList")


const tasks = [];
function addTasks(){
    const task = input.value;

    if (task=== "") return;

    tasks.push(task);

    const li = document.createElement("li");
    li.textContent = task;

    li.addEventListener("click", function(){
        li.classList.toggle("done");
    });

    list.append(li);
    input.value="";
}
button.addEventListener("click", addTasks);
const taskInput=document.getElementById('task-input')
const addBtn=document.getElementById('addTaskBtn')
const taskList=document.getElementById('task-list')
function addTask(){
    const taskText=taskInput.value.trim();
    if(taskText==""){
        alert("Write task first!")
        return
    }
    const li=document.createElement('li')
    textNode=document.createTextNode(taskText)
    li.appendChild(textNode)
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener('click',function(){
        li.remove();
    })
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    taskInput.value = "";
    taskInput.focus();
}
addBtn.addEventListener('click',addTask)
taskInput.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    addTask();
  }
});

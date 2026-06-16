// Load tasks when page opens
window.onload = function () {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        createTaskElement(task);
    });
};


// Contact Form Validation

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let output = document.getElementById("formMessage");

    if(name === "" || email === "" || message === ""){
        output.innerText = "Please fill all fields!";
        output.style.color = "red";
        return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(emailPattern)){
        output.innerText = "Enter a valid email!";
        output.style.color = "red";
        return;
    }

    output.innerText = "Form Submitted Successfully!";
    output.style.color = "green";

    form.reset();
});


// Add Task

function addTask(){

    let taskInput = document.getElementById("taskInput");
    let task = taskInput.value.trim();

    if(task === ""){
        alert("Please enter a task!");
        return;
    }

    createTaskElement(task);

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value = "";
}


// Create Task Element

function createTaskElement(task){

    let li = document.createElement("li");

    li.innerHTML = `
        ${task}
        <button class="delete-btn" onclick="deleteTask(this)">
            Delete
        </button>
    `;

    document.getElementById("taskList").appendChild(li);
}


// Delete Task

function deleteTask(button){

    let li = button.parentElement;

    let taskText = li.firstChild.textContent.trim();

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks = tasks.filter(task => task !== taskText);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    li.remove();
}
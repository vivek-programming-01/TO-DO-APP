// Input box ko select kar rahe hain
const taskInput = document.getElementById("taskInput");

// Add button ko select kar rahe hain
const addBtn = document.getElementById("addBtn");

// Task list (ul) ko select kar rahe hain
const taskList = document.getElementById("taskList");

// Add button par click event laga rahe hain
addBtn.addEventListener("click", function () {

    // Input box se task ki value le rahe hain
    // trim() extra spaces ko remove karta hai
    const task = taskInput.value.trim();

    // Agar input empty hai to function yahi stop ho jayega
    if (task === "") {
        return;
    }

    // Ek naya <li> element create kar rahe hain
    const li = document.createElement("li");

    // <li> ke andar task aur Delete button add kar rahe hain
    li.innerHTML = `
        <span>${task}</span>
        <button class="delete">Delete</button>
    `;

    // Naye <li> ko task list ke andar add kar rahe hain
    taskList.appendChild(li);

    // Task add hone ke baad input box ko empty kar rahe hain
    taskInput.value = "";

    // Abhi jo Delete button create hua hai usko select kar rahe hain
    const deleteBtn = li.querySelector(".delete");

    // Delete button par click event laga rahe hain
    deleteBtn.addEventListener("click", function () {

        // Jis task ke andar ye button hai us <li> ko remove kar rahe hain
        li.remove();
    });
});
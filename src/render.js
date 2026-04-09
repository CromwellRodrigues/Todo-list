// #5 A module dedicated to drawing the list on the screen. Whenever the data changes, this function "refreshes" the view.
// Its only job is to take data and turn it into HTML. It doesn't decide the priority of a task; it just displays the color you tell it to.

import { createTodo } from './todo.js';
import { saveAllProjects } from './storage.js';
// save when new task is added. 


// grab modal elements from HTML
const modal = document.getElementById("todo-modal");
const closeModal = document.getElementById("close-modal");
const todoForm = document.getElementById("todo-form");

export function renderTask(project, allProjects) {
    
    const contentDiv = document.getElementById('content');
    contentDiv.innerHTML = "";

    const cardDiv = document.createElement('div');
    cardDiv.className = "bg-green-100 p-4 rounded-lg shadow-md grid grid-cols-1 md:grid-cols-3 gap-4";
    contentDiv.appendChild(cardDiv);

    //3  render the project title
    const projectTitle = document.createElement('h2');
    projectTitle.textContent = project.projectName;
    projectTitle.className = "text-2xl font-semibold mb-4 col-span-full text-center uppercase tracking-wide text-emerald-900";
    cardDiv.appendChild(projectTitle);

    // 4. create "add new task" button
    const addNewTaskButton = document.createElement('button');
    addNewTaskButton.textContent = "Add New Task";
    addNewTaskButton.className = "mb-4 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold w-fit col-span-full mx-auto hover:bg-blue-700 transition-colors duration-300";

    cardDiv.appendChild(addNewTaskButton);



    // open the modal using onclick not addEventListener This overwrites any previous listener. It ensures there is always exactly one instruction for what happens when that button is clicked, no matter how many times the screen refreshes.
    addNewTaskButton.onclick = () => {
        modal.classList.remove("hidden");
        modal.classList.add("flex");
    };

    // close modal when close button is clicked 
    closeModal.onclick = () => {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
        todoForm.reset();
    };


    // handle form submission
    todoForm.onsubmit = (e) => {
        e.preventDefault();

        // grab values from modal inputs 
        const title = document.getElementById("task-title").value;
        const desc = document.getElementById("task-desc").value;
        const date = document.getElementById("task-date").value;    
        
        
        const priority = document.getElementById("task-priority").value;
    

         // create new to do and add to the current project

        const newTask = createTodo(title, desc, date, priority);
        project.addTodo(newTask);
        // save #1 after adding a task to the array
        saveAllProjects(allProjects);


        // close modal and refresh the UI
        modal.classList.add("hidden");
        modal.classList.remove("flex");
        todoForm.reset();

        // refresh both current project and full list
        renderTask(project, allProjects);
    };


    // loop through the todos project.todos array 
        // render the task cards
        project.todos.forEach(todo => {
        const taskDiv = document.createElement('div');
     
        taskDiv.className = "bg-white p-4 rounded-lg shadow-sm text-center";

        const taskTitle = document.createElement('h3');
        taskTitle.textContent = todo.title;
        taskTitle.className = "text-xl font-semibold mb-2";

        const taskDescription = document.createElement('p');
        taskDescription.textContent = todo.description;
        taskDescription.className = "text-gray-600 mb-2";


        const taskDueDate = document.createElement('p');
        taskDueDate.textContent = `Due: ${todo.dueDate}`;
        taskDueDate.className = "text-gray-500 mb-2 text-sm";

        if (todo.priority === "High") {
             taskDiv.classList.add("border-2", "border-red-500");
        } else if (todo.priority === "Medium") {
             taskDiv.classList.add("border-2", "border-yellow-500");
        }  else if (todo.priority === "Low") {
             taskDiv.classList.add("border-2", "border-green-500");
        }   


        // complete button
        const completeButton = document.createElement('button');
        completeButton.textContent = todo.completed ? "Mark as Incomplete" : "Mark as Complete";
        completeButton.className = `px-4 py-2 rounded-lg font-semibold ${todo.completed ? "bg-emerald-600 text-white" : "bg-amber-600 text-white"}`; 


        // add listener inside forEach - used closures 
        completeButton.onclick = () => {
            todo.toggleStatus();
            // #2 save 
            saveAllProjects(allProjects);
            renderTask(project, allProjects);
           
        };

        // add delete button
        const deleteButton = document.createElement('button');
        deleteButton.textContent = "Delete Task";
        deleteButton.className = " ml-4 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold mt-2";


        // append everything to the card
        taskDiv.appendChild(taskTitle);
        taskDiv.appendChild(taskDescription);
        taskDiv.appendChild(taskDueDate);
        taskDiv.appendChild(completeButton);
        taskDiv.appendChild(deleteButton)
        cardDiv.appendChild(taskDiv);

        deleteButton.onclick = () => {
            project.todos = project.todos.filter(t => t !== todo);
            // #3 save after deleting a task
            saveAllProjects(allProjects);
            renderTask(project, allProjects);
        };

    });

}

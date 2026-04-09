// 3 - the brain of the app 
import './styles.css';

import { createProject } from './project.js';
import { createTodo } from './todo.js';
import { renderTask } from './render.js';
import { renderSidebar } from './renderSidebar.js';
import { loadAllProjects } from './storage.js';
import { saveAllProjects } from './storage.js';

let allProjects = [];

// get data from local storage 
const savedData = loadAllProjects();

if (savedData && savedData.length > 0) {

    allProjects = savedData.map(projectData => {

        // rehydrate project and todos from plain objects back into their original structures with methods. We have to do this because when we save to localStorage, we lose the methods and just get plain objects back when we load. So we have to recreate the projects and todos using the factory functions, and then copy over the properties from the saved data. This way, when we call addTodo or any other method on these objects, they will work as expected.
        const project = createProject(projectData.projectName);

        projectData.todos.forEach(todoData => {

            const todo = createTodo(todoData.title, todoData.description, todoData.dueDate, todoData.priority);

            todo.completed = todoData.completed;
            project.addTodo(todo);
        });
        return project;

    });
    } else {
        // if no data in storage, create default project and task

        const defaultProject = createProject('Default Project');
        defaultProject.addTodo(createTodo('JavaScript', 'Finish 12 projects', '2026-04-12', 'High'));

        const workProject = createProject('Work');
        const studyProject = createProject('Study');

        allProjects.push(defaultProject, workProject, studyProject);

    };
   

// start the UI
renderSidebar(allProjects);

renderTask(allProjects[0], allProjects);


const addProjectButton = document.getElementById("add-project-btn"); 

addProjectButton.onclick = () => {  
    const name = prompt("Enter project name:");
    if (name && name.trim() !== "") {
        const newProject = createProject(name);
        allProjects.push(newProject);

        saveAllProjects(allProjects);
        renderSidebar(allProjects);

        renderTask(newProject, allProjects);
    }
};

// #6 loop through the array allProjects 

import  { renderTask } from './render.js';
import { saveAllProjects } from './storage.js';

export const renderSidebar = (allProjects) => {
    const sidebar = document.getElementById("project-list");
    sidebar.innerHTML = ""; // clear existing content

    allProjects.forEach((project, index) => {

        const container = document.createElement("div");
        container.className = "mb-2 lex items-center justify-between group";


        const projectButton = document.createElement("button");
        projectButton.textContent = project.projectName;
        projectButton.className = "w-fit text-left px-4 py-2 rounded-lg hover:bg-emerald-500 transition-colors duration-300 font-semibold text-md tracking-wide capitalize mr-4";

        projectButton.onclick = () => {
            renderTask(project, allProjects);
        };

        sidebar.appendChild(projectButton);


        // delete button
        const deleteButton = document.createElement("button");
        deleteButton.innerHTML = "&times;";
        deleteButton.className = "px-2 py-1 bg-red-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300";


        deleteButton.onclick = (e) => {
           e.stopPropagation(); // Prevents clicking 'X' from also selecting the project
        if (confirm(`Delete ${project.projectName}? This will remove all associated tasks.`)) {
             allProjects.splice(index, 1);
             saveAllProjects(allProjects);
             renderSidebar(allProjects);


            // If we deleted the project we were looking at, show the first one left
            if (allProjects.length > 0) {
                renderTask(allProjects[0], allProjects);
            } else {
                document.getElementById("task-grid").innerHTML = "Select or add a project";
            }
}
        };

        container.appendChild(projectButton);
        container.appendChild(deleteButton);
        sidebar.appendChild(container);
    });
}

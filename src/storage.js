// #4 Logic to handle localStorage
// Its only job is to talk to the browser's memory. It doesn't know how to create a project, it doesn't know how to draw a button, and it doesn't know how to listen for clicks. It just saves and loads data.


// 
export function saveAllProjects(projects) {
    localStorage.setItem("myTodoProject", JSON.stringify(projects));
}


export function loadAllProjects() {
    const data = localStorage.getItem("myTodoProject");

    if (!data || data === "undefined") return null;
    try {
    return JSON.parse(data) 
    } catch (e) {
        console.error("Error parsing project data from localStorage:", e);
        return null;
    }
    
}
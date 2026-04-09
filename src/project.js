// #3 Logic to create a project/task and add/remove todos from it.

export function createProject(projectName) {

    // create an object 
    // properties: projectName, todos (array)
    // method: addTodo (takes a string and adds it to the todos array)
    return {
        projectName,
        todos : [],

        addTodo : function(newTodo) {
            this.todos.push(newTodo)
        }
    }
}
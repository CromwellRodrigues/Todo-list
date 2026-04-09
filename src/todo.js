// #2 A factory function or class to create a new Todo object
// Its only job is to define what a Todo is. It doesn't know about the browser, it doesn't know about localStorage, and it doesn't know how to draw a button.
// Should have title, description, dueDate, priority, and notes.

export function createTodo (title, description, dueDate, priority ) {
    return {
        title,
        description,
        dueDate,
        priority,
        completed : false,
        toggleStatus : function() {
            this.completed = !this.completed;
        }

        
    }
}
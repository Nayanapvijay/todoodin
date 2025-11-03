import Todo from './Todo.js'; // Assuming Todo.js is in the same directory

// Function to generate a simple unique ID for the project
const generateUniqueID = () => {
    return 'P-' + Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
};

class Project {
    constructor(title) {
        this.title = title;
        this.id = generateUniqueID();
        this.todos = []; // This array holds instances of the Todo class
    }

    /**
     * Adds a Todo object to the project's todos array.
     * @param {Todo} todoItem - An instance of the Todo class.
     */
    addTodo(todoItem) {
        if (todoItem instanceof Todo) {
            this.todos.push(todoItem);
            return true;
        }
        return false;
    }

    /**
     * Finds and removes a Todo from the project by its unique ID.
     * @param {string} todoID - The unique ID of the todo to delete.
     * @returns {boolean} - True if the todo was found and deleted, false otherwise.
     */
    deleteTodo(todoID) {
        const initialLength = this.todos.length;
        // Filter the todos array, keeping only those whose ID doesn't match the todoID
        this.todos = this.todos.filter(todo => todo.id !== todoID);
        
        // Check if the length has changed to confirm deletion
        return this.todos.length < initialLength;
    }

    /**
     * Simple method to rename the project.
     * @param {string} newTitle - The new title for the project.
     */
    rename(newTitle) {
        this.title = newTitle;
    }
}

export default Project;
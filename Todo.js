// Function to generate a simple unique ID (e.g., timestamp + random number)
// In a real app, you might use a library like 'uuid' or database ID.
const generateUniqueID = () => {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
};

class Todo {
    constructor(title, description, dueDate, priority, notes = '') {
        // Core required properties
        this.title = title;
        this.description = description;
        this.dueDate = dueDate; // Expecting a date string or Date object
        this.priority = priority; // e.g., 'Low', 'Medium', 'High'
        
        // Optional properties
        this.notes = notes;
        
        // Internal state properties
        this.isComplete = false;
        this.id = generateUniqueID();
    }

    /**
     * Toggles the completion status of the todo.
     * This is a method that must be restored after loading from JSON.
     */
    toggleComplete() {
        this.isComplete = !this.isComplete;
    }

    /**
     * Updates all editable properties of the todo.
     * @param {Object} updates - An object containing properties to update.
     */
    updateDetails(updates) {
        if (updates.title !== undefined) this.title = updates.title;
        if (updates.description !== undefined) this.description = updates.description;
        if (updates.dueDate !== undefined) this.dueDate = updates.dueDate;
        if (updates.priority !== undefined) this.priority = updates.priority;
        if (updates.notes !== undefined) this.notes = updates.notes;
    }
}

export default Todo;
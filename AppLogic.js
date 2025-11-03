// AppLogic.js

import Project from './Project.js';
import Todo from './Todo.js';
import * as Storage from './Storage.js'; 

// --- Application State (The Model) ---
let projects = [];
let currentProjectID = null; 

// --- Internal Helper Functions ---

/**
 * Converts a plain object retrieved from localStorage back into a Todo class instance.
 */
const restoreTodoMethods = (todoObj) => {
    const restoredTodo = new Todo(
        todoObj.title, 
        todoObj.description, 
        todoObj.dueDate, 
        todoObj.priority, 
        todoObj.notes
    );
    restoredTodo.isComplete = todoObj.isComplete;
    restoredTodo.id = todoObj.id; 
    return restoredTodo;
};

const getProjectById = (projectID) => {
    return projects.find(p => p.id === projectID);
};

const saveProjects = () => {
    Storage.saveProjects(projects);
};

// --- Core Logic ---

const initializeApp = () => {
    const storedData = Storage.getProjects(); 

    if (storedData && storedData.length > 0) {
        // Data found: Restore the objects
        projects = storedData.map(projectObj => {
            const restoredProject = new Project(projectObj.title);
            restoredProject.id = projectObj.id; 
            
            // Restore all todos within the project, including their methods
            restoredProject.todos = projectObj.todos.map(restoreTodoMethods);
            return restoredProject;
        });
    } else {
        // No data found: Create the default project
        console.log("No data found, creating default project.");
        const defaultProject = new Project('Inbox');
        projects.push(defaultProject);
    }

    // Set the first project as the currently viewed project
    currentProjectID = projects[0].id;
    saveProjects(); 
};

// --- CRUD Functions ---

const createProject = (title) => {
    const newProject = new Project(title);
    projects.push(newProject);
    saveProjects(); 
};

const createTodo = (projectID, title, description, dueDate, priority, notes) => {
    const project = getProjectById(projectID);
    if (project) {
        const newTodo = new Todo(title, description, dueDate, priority, notes);
        project.addTodo(newTodo);
        saveProjects();
    } else {
        console.error(`Project with ID ${projectID} not found.`);
    }
}
const updateTodo = (projectID, todoID, updates) => {
    const project = getProjectById(projectID);
    if (project) {
        const todo = project.todos.find(t => t.id === todoID);
        if (todo) {
            todo.updateDetails(updates); // Uses the method from Todo.js
            saveProjects(); // Persist changes
            return true;
        }
    }
    return false;
};
const deleteTodo = (projectID, todoID) => {
    const project = getProjectById(projectID);
    if (project && project.deleteTodo(todoID)) {
        saveProjects(); 
        return true;
    }
    return false;
};

// --- Getter/Setter Functions ---

const getAllProjects = () => {
    return [...projects]; 
};

const getTodosForProject = (projectID) => { 
    const project = projects.find(p => p.id === projectID);
    return project ? [...project.todos] : []; 
};

const getCurrentProjectID = () => { 
    return currentProjectID;
};

const setActiveProject = (projectID) => {
    currentProjectID = projectID;
};
const getTodoById = (projectID, todoID) => {
    const project = getProjectById(projectID);
    if (project) {
        return project.todos.find(todo => todo.id === todoID);
    }
    return null;
};

// AppLogic.js (Update Exported Interface)
export {
    // ... other exports
    getTodoById, // <--- NEW EXPORT
};

// --- Exported Interface ---

export {
    initializeApp,
    createProject,
    createTodo,
    deleteTodo,
    getAllProjects, 
    getTodosForProject,
    getCurrentProjectID,
    setActiveProject, 
    updateTodo// <--- EXPORTED
};

// Call initialization immediately upon module load
initializeApp();
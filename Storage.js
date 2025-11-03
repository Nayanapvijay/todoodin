// Define the key used to store the data in localStorage
const STORAGE_KEY = 'todoProjects'; 

/**
 * Saves the entire application state (the array of projects) to localStorage.
 * Since functions cannot be stored in JSON, we rely on the fact that
 * the Project and Todo instances become simple objects when stringified.
 * * @param {Array} projectsArray - The array of Project instances to save.
 */
const saveProjects = (projectsArray) => {
    try {
        // 1. Convert the JavaScript object (with all projects/todos) into a JSON string
        const jsonString = JSON.stringify(projectsArray);
        
        // 2. Store the string in localStorage
        localStorage.setItem(STORAGE_KEY, jsonString);
        console.log("Projects saved successfully to localStorage.");

    } catch (error) {
        console.error("Error saving projects to localStorage:", error);
    }
};

/**
 * Retrieves the projects data from localStorage.
 * * @returns {Array | null} - The parsed array of project objects, or null if no data is found.
 */
const getProjects = () => {
    try {
        // 1. Retrieve the JSON string from localStorage
        const jsonString = localStorage.getItem(STORAGE_KEY);
        
        // 2. Guardrail: Check if data exists
        if (jsonString === null || jsonString === 'undefined') {
            console.log("No existing data found in localStorage.");
            return null;
        }

        // 3. Convert the JSON string back into a JavaScript object (array of projects)
        const projects = JSON.parse(jsonString);
        console.log("Projects loaded successfully from localStorage.");
        return projects;

    } catch (error) {
        console.error("Error loading or parsing projects from localStorage:", error);
        // If there's a parsing error, return null to indicate data failure
        return null;
    }
};

export {
    saveProjects,
    getProjects,
};
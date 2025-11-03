import { 
    getAllProjects, 
    getTodosForProject, 
    getCurrentProjectID,
    createProject,
    createTodo,
    deleteTodo,
    setActiveProject,
    getTodoById,
    updateTodo, // Added the updateTodo import
    // Add other AppLogic functions here as they are implemented (e.g., deleteProject)
} from './AppLogic.js';

// --- Caching DOM Elements ---
const getElement = (id) => document.getElementById(id);

const projectListContainer = getElement('project-list');
const todoListContainer = getElement('todo-list');     
const todoDetailContainer = getElement('todo-details'); 

// --- Rendering Functions ---

/**
 * Renders the full details of a single todo into the detail panel (including the edit form).
 * @param {string} projectID - The ID of the currently active project.
 * @param {string} todoID - The ID of the todo to display.
 */
const renderTodoDetails = (projectID, todoID) => {
    const todo = getTodoById(projectID, todoID);
    
    if (!todo) {
        todoDetailContainer.innerHTML = '<h3>Todo not found.</h3>';
        todoDetailContainer.style.display = 'block';
        return;
    }
    
    // --- Render Editable Form ---
    todoDetailContainer.innerHTML = `
        <form id="edit-form" data-todo-id="${todo.id}">
            <h3 class="detail-header">Edit: ${todo.title}</h3>
            
            <label for="detail-title-input">Title:</label>
            <input type="text" id="detail-title-input" value="${todo.title}" required>
            
            <label for="detail-desc-input">Description:</label>
            <textarea id="detail-desc-input">${todo.description || ''}</textarea>

            <label for="detail-due-input">Due Date:</label>
            <input type="date" id="detail-due-input" value="${todo.dueDate}" required>

            <label for="detail-priority-select">Priority:</label>
            <select id="detail-priority-select">
                <option value="Low" ${todo.priority === 'Low' ? 'selected' : ''}>Low</option>
                <option value="Medium" ${todo.priority === 'Medium' ? 'selected' : ''}>Medium</option>
                <option value="High" ${todo.priority === 'High' ? 'selected' : ''}>High</option>
            </select>
            
            <button type="submit" id="save-todo-btn">Save Changes</button>
            <button type="button" id="close-details-btn">Cancel</button>
        </form>
    `;

    todoDetailContainer.style.display = 'block'; 

    // --- Dynamic Event Binding for the Edit Form ---
    const editForm = getElement('edit-form');
    
    editForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // 1. Collect form data
        const newTitle = getElement('detail-title-input').value.trim();
        const newDesc = getElement('detail-desc-input').value.trim();
        const newDue = getElement('detail-due-input').value;
        const newPriority = getElement('detail-priority-select').value;
        
        // 2. Prepare updates object
        const updates = {
            title: newTitle,
            description: newDesc,
            dueDate: newDue,
            priority: newPriority,
        };
        
        // 3. Call AppLogic update function
        updateTodo(projectID, todoID, updates);
        
        // 4. Update UI
        renderTodos(projectID); 
        renderTodoDetails(projectID, todoID); // Re-render details to show changes
    });

    // --- Dynamic Event Binding for Close Button ---
    getElement('close-details-btn').addEventListener('click', () => {
        todoDetailContainer.style.display = 'none';
        todoDetailContainer.innerHTML = ''; // Clear panel content
    });
};

/**
 * Renders the list of all projects in the sidebar.
 */
const renderProjects = () => {
    // 🛑 Null Check: Essential for initial load if containers aren't ready
    if (!projectListContainer) return; 

    projectListContainer.innerHTML = ''; 
    const projects = getAllProjects();
    const currentProjectID = getCurrentProjectID();

    projects.forEach(project => {
        const projectItem = document.createElement('li');
        projectItem.classList.add('project-item');
        
        if (project.id === currentProjectID) {
            projectItem.classList.add('active');
        }

        projectItem.dataset.projectId = project.id;
        projectItem.textContent = project.title;
        
        // Attach click listener for project switching
        projectItem.addEventListener('click', () => {
            setActiveProject(project.id);
            renderProjects(); // Re-render sidebar to highlight active project
            renderTodos(project.id); // Re-render main area for the new project
        });

        projectListContainer.appendChild(projectItem);
    });
};

/**
 * Renders the todos for the currently active project.
 */
const renderTodos = (projectID) => {
    // 🛑 Null Check
    if (!todoListContainer) return;

    todoListContainer.innerHTML = ''; 
    const todos = getTodosForProject(projectID);

    todos.forEach(todo => {
        const todoItem = document.createElement('div');
        todoItem.classList.add('todo-card', `priority-${todo.priority.toLowerCase()}`);
        
        // --- Title and Due Date ---
        const titleDueDate = document.createElement('span'); 
        titleDueDate.textContent = `${todo.title} (Due: ${todo.dueDate})`;

        // --- View Details Button ---
        const viewDetailsBtn = document.createElement('button'); 
        viewDetailsBtn.textContent = 'Details';
        viewDetailsBtn.addEventListener('click', (e) => {
            e.stopPropagation(); 
            renderTodoDetails(projectID, todo.id);
        });

        // --- Delete Button ---
        const deleteBtn = document.createElement('button'); 
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation(); 
            // 1. Call logic
            deleteTodo(projectID, todo.id);
            // 2. Re-render UI
            renderTodos(projectID); 
            // Note: renderProjects is often called here if counts/badges are added later
        });
        
        todoItem.appendChild(titleDueDate);
        todoItem.appendChild(viewDetailsBtn);
        todoItem.appendChild(deleteBtn);
        
        todoListContainer.appendChild(todoItem);
    });
};

// --- Event Binding (User Input Handlers) ---

/**
 * Binds listeners to static form elements.
 */
const bindEventListeners = () => {
    // 1. Add New Project Button
    const newProjectBtn = getElement('new-project-btn'); 
    
    if (newProjectBtn) {
        newProjectBtn.addEventListener('click', () => {
            const title = prompt("Enter new project title:");
            if (title) {
                createProject(title); 
                
                const newProjectID = getAllProjects().slice(-1)[0].id;
                setActiveProject(newProjectID); 
                
                renderProjects();
                renderTodos(newProjectID); 
            }
        });
    }

    // 2. Add New Todo Form
    const newTodoForm = getElement('new-todo-form'); 
    
    if (newTodoForm) {
        newTodoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const activeProjectID = getCurrentProjectID();
            
            const title = getElement('todo-title-input').value.trim();
            const desc = getElement('todo-desc-input').value.trim();
            const due = getElement('todo-due-input').value; // YYYY-MM-DD
            const priority = getElement('todo-priority-select').value;
            
            if (!title || title.length === 0 || !due) {
                alert("Please enter a valid Title and Due Date.");
                return;
            }
            
            createTodo(activeProjectID, title, desc, due, priority, ''); 
            
            renderTodos(activeProjectID);
            newTodoForm.reset();
        });
    }
};

// --- Initialization ---

/**
 * The main function to run on application startup.
 */
const initializeUI = () => {
    const activeProjectID = getCurrentProjectID();
    
    // 1. Bind static event handlers first
    bindEventListeners();
    
    // 2. Render all projects in the sidebar
    renderProjects();

    // 3. Render todos for the active project
    if (activeProjectID) {
        renderTodos(activeProjectID);
    }
};

export {
    initializeUI
};
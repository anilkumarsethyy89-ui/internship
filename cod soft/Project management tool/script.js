// Load projects from localStorage
function loadProjects() {
    const projects = JSON.parse(localStorage.getItem('projects')) || [];
    const container = document.getElementById('projects-container');
    container.innerHTML = '';
    
    projects.forEach((project, projectIndex) => {
        const projectDiv = document.createElement('div');
        projectDiv.className = 'project';
        projectDiv.innerHTML = `
            <h3>${project.name}</h3>
            <p>${project.description}</p>
            <h4>Tasks:</h4>
            <div id="tasks-${projectIndex}"></div>
            <button onclick="addTask(${projectIndex})">Add Task</button>
        `;
        
        // Load tasks for this project
        const tasksDiv = projectDiv.querySelector(`#tasks-${projectIndex}`);
        project.tasks.forEach((task, taskIndex) => {
            const taskDiv = document.createElement('div');
            taskDiv.className = 'task';
            taskDiv.innerHTML = `
                <strong>${task.name}</strong> - Assigned to: ${task.assignee} - Deadline: ${task.deadline} - Status: 
                <select onchange="updateTaskStatus(${projectIndex}, ${taskIndex}, this.value)">
                    <option value="Not Started" ${task.status === 'Not Started' ? 'selected' : ''}>Not Started</option>
                    <option value="In Progress" ${task.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                    <option value="Completed" ${task.status === 'Completed' ? 'selected' : ''}>Completed</option>
                </select>
            `;
            tasksDiv.appendChild(taskDiv);
        });
        
        container.appendChild(projectDiv);
    });
}

// Add a new project
document.getElementById('add-project').addEventListener('click', () => {
    const name = document.getElementById('project-name').value.trim();
    const desc = document.getElementById('project-desc').value.trim();
    
    if (!name) {
        alert('Project name is required!');
        return;
    }
    
    const projects = JSON.parse(localStorage.getItem('projects')) || [];
    projects.push({ name, description: desc, tasks: [] });
    localStorage.setItem('projects', JSON.stringify(projects));
    
    document.getElementById('project-name').value = '';
    document.getElementById('project-desc').value = '';
    loadProjects();
});

// Add a task to a project
function addTask(projectIndex) {
    const taskName = prompt('Task Name:');
    const assignee = prompt('Assignee:');
    const deadline = prompt('Deadline (e.g., 2023-12-31):');
    
    if (!taskName || !assignee || !deadline) {
        alert('All fields are required!');
        return;
    }
    
    const projects = JSON.parse(localStorage.getItem('projects')) || [];
    projects[projectIndex].tasks.push({ name: taskName, assignee, deadline, status: 'Not Started' });
    localStorage.setItem('projects', JSON.stringify(projects));
    loadProjects();
}

// Update task status
function updateTaskStatus(projectIndex, taskIndex, status) {
    const projects = JSON.parse(localStorage.getItem('projects')) || [];
    projects[projectIndex].tasks[taskIndex].status = status;
    localStorage.setItem('projects', JSON.stringify(projects));
    loadProjects();
}

// Initialize on page load
loadProjects();
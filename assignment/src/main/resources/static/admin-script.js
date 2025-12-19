// DOM Elements
const tabLinks = document.querySelectorAll('.nav-links a');
const contentSections = document.querySelectorAll('.content');

// Tab switching functionality
tabLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all links and content sections
        tabLinks.forEach(l => l.classList.remove('active'));
        contentSections.forEach(section => section.classList.remove('active'));
        
        // Add active class to clicked link
        link.classList.add('active');
        
        // Show corresponding content section
        const tabId = link.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
        
        // Load data for the active tab
        switch(tabId) {
            case 'dashboard':
                loadDashboardStats();
                break;
            case 'projects':
                loadProjects();
                break;
            case 'clients':
                loadClients();
                break;
            case 'contacts':
                loadContacts();
                break;
            case 'subscribers':
                loadSubscribers();
                break;
        }
    });
});

// Load dashboard statistics
async function loadDashboardStats() {
    try {
        const projectsResponse = await fetch('/api/projects');
        const clientsResponse = await fetch('/api/clients');
        const contactsResponse = await fetch('/api/contact-forms');
        const subscribersResponse = await fetch('/api/subscribers');
        
        const projects = await projectsResponse.json();
        const clients = await clientsResponse.json();
        const contacts = await contactsResponse.json();
        const subscribers = await subscribersResponse.json();
        
        document.getElementById('projects-count').textContent = projects.length;
        document.getElementById('clients-count').textContent = clients.length;
        document.getElementById('contacts-count').textContent = contacts.length;
        document.getElementById('subscribers-count').textContent = subscribers.length;
    } catch (error) {
        console.error('Error loading dashboard stats:', error);
    }
}

// Load projects for management
async function loadProjects() {
    try {
        const response = await fetch('/api/projects');
        const projects = await response.json();
        
        const tbody = document.querySelector('#projects-table tbody');
        tbody.innerHTML = '';
        
        projects.forEach(project => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${project.id}</td>
                <td>${project.name}</td>
                <td>${project.description.substring(0, 50)}...</td>
                <td><img src="${project.imageUrl || ''}" alt="${project.name}" width="50"></td>
                <td>
                    <button class="btn-action btn-delete" onclick="deleteProject(${project.id})">Delete</button>
                </td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading projects:', error);
    }
}

// Load clients for management
async function loadClients() {
    try {
        const response = await fetch('/api/clients');
        const clients = await response.json();
        
        const tbody = document.querySelector('#clients-table tbody');
        tbody.innerHTML = '';
        
        clients.forEach(client => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${client.id}</td>
                <td>${client.name}</td>
                <td>${client.designation}</td>
                <td>${client.description.substring(0, 50)}...</td>
                <td><img src="${client.imageUrl || ''}" alt="${client.name}" width="50"></td>
                <td>
                    <button class="btn-action btn-delete" onclick="deleteClient(${client.id})">Delete</button>
                </td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading clients:', error);
    }
}

// Load contact forms
async function loadContacts() {
    try {
        const response = await fetch('/api/contact-forms');
        const contacts = await response.json();
        
        const tbody = document.querySelector('#contacts-table tbody');
        tbody.innerHTML = '';
        
        contacts.forEach(contact => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${contact.id}</td>
                <td>${contact.fullName}</td>
                <td>${contact.email}</td>
                <td>${contact.mobileNumber || 'N/A'}</td>
                <td>${contact.city || 'N/A'}</td>
                <td>
                    <button class="btn-action btn-delete" onclick="deleteContact(${contact.id})">Delete</button>
                </td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading contacts:', error);
    }
}

// Load subscribers
async function loadSubscribers() {
    try {
        const response = await fetch('/api/subscribers');
        const subscribers = await response.json();
        
        const tbody = document.querySelector('#subscribers-table tbody');
        tbody.innerHTML = '';
        
        subscribers.forEach(subscriber => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${subscriber.id}</td>
                <td>${subscriber.email}</td>
                <td>
                    <button class="btn-action btn-delete" onclick="deleteSubscriber(${subscriber.id})">Delete</button>
                </td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading subscribers:', error);
    }
}

// Project form submission
document.getElementById('project-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('project-name').value;
    const imageUrl = document.getElementById('project-image').value;
    const description = document.getElementById('project-description').value;
    
    const projectData = {
        name: name,
        imageUrl: imageUrl,
        description: description
    };
    
    try {
        const response = await fetch('/api/projects', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(projectData)
        });
        
        if (response.ok) {
            alert('Project added successfully!');
            document.getElementById('project-form').reset();
            loadProjects();
            loadDashboardStats(); // Update dashboard stats
        } else {
            alert('Error adding project.');
        }
    } catch (error) {
        console.error('Error adding project:', error);
        alert('Error adding project.');
    }
});

// Client form submission
document.getElementById('client-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('client-name').value;
    const designation = document.getElementById('client-designation').value;
    const imageUrl = document.getElementById('client-image').value;
    const description = document.getElementById('client-description').value;
    
    const clientData = {
        name: name,
        designation: designation,
        imageUrl: imageUrl,
        description: description
    };
    
    try {
        const response = await fetch('/api/clients', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(clientData)
        });
        
        if (response.ok) {
            alert('Client added successfully!');
            document.getElementById('client-form').reset();
            loadClients();
            loadDashboardStats(); // Update dashboard stats
        } else {
            alert('Error adding client.');
        }
    } catch (error) {
        console.error('Error adding client:', error);
        alert('Error adding client.');
    }
});

// Delete functions
async function deleteProject(id) {
    if (confirm('Are you sure you want to delete this project?')) {
        try {
            const response = await fetch(`/api/projects/${id}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                alert('Project deleted successfully!');
                loadProjects();
                loadDashboardStats(); // Update dashboard stats
            } else {
                alert('Error deleting project.');
            }
        } catch (error) {
            console.error('Error deleting project:', error);
            alert('Error deleting project.');
        }
    }
}

async function deleteClient(id) {
    if (confirm('Are you sure you want to delete this client?')) {
        try {
            const response = await fetch(`/api/clients/${id}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                alert('Client deleted successfully!');
                loadClients();
                loadDashboardStats(); // Update dashboard stats
            } else {
                alert('Error deleting client.');
            }
        } catch (error) {
            console.error('Error deleting client:', error);
            alert('Error deleting client.');
        }
    }
}

async function deleteContact(id) {
    if (confirm('Are you sure you want to delete this contact form?')) {
        try {
            const response = await fetch(`/api/contact-forms/${id}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                alert('Contact form deleted successfully!');
                loadContacts();
                loadDashboardStats(); // Update dashboard stats
            } else {
                alert('Error deleting contact form.');
            }
        } catch (error) {
            console.error('Error deleting contact form:', error);
            alert('Error deleting contact form.');
        }
    }
}

async function deleteSubscriber(id) {
    if (confirm('Are you sure you want to delete this subscriber?')) {
        try {
            const response = await fetch(`/api/subscribers/${id}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                alert('Subscriber deleted successfully!');
                loadSubscribers();
                loadDashboardStats(); // Update dashboard stats
            } else {
                alert('Error deleting subscriber.');
            }
        } catch (error) {
            console.error('Error deleting subscriber:', error);
            alert('Error deleting subscriber.');
        }
    }
}

// Initialize dashboard on page load
document.addEventListener('DOMContentLoaded', () => {
    loadDashboardStats();
});
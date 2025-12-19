// DOM Elements
const projectsContainer = document.getElementById('projects-container');
const clientsContainer = document.getElementById('clients-container');
const contactForm = document.getElementById('contact-form');
const newsletterForm = document.getElementById('newsletter-form');

// Fetch and display projects
async function fetchProjects() {
    try {
        const response = await fetch('/api/projects');
        const projects = await response.json();
        
        projectsContainer.innerHTML = '';
        
        projects.forEach(project => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            projectCard.innerHTML = `
                <img src="${project.imageUrl || 'https://via.placeholder.com/300x200?text=Project+Image'}" alt="${project.name}" class="project-image">
                <div class="project-content">
                    <h3>${project.name}</h3>
                    <p>${project.description}</p>
                    <a href="#" class="btn-read-more">Read More</a>
                </div>
            `;
            projectsContainer.appendChild(projectCard);
        });
    } catch (error) {
        console.error('Error fetching projects:', error);
    }
}

// Fetch and display clients
async function fetchClients() {
    try {
        const response = await fetch('/api/clients');
        const clients = await response.json();
        
        clientsContainer.innerHTML = '';
        
        clients.forEach(client => {
            const clientCard = document.createElement('div');
            clientCard.className = 'client-card';
            clientCard.innerHTML = `
                <img src="${client.imageUrl || 'https://via.placeholder.com/100x100?text=Client'}" alt="${client.name}" class="client-image">
                <div class="client-content">
                    <p>"${client.description}"</p>
                    <div class="client-info">
                        <h4>${client.name}</h4>
                        <p>${client.designation}</p>
                    </div>
                </div>
            `;
            clientsContainer.appendChild(clientCard);
        });
    } catch (error) {
        console.error('Error fetching clients:', error);
    }
}

// Handle contact form submission
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const fullName = document.getElementById('full-name').value;
    const email = document.getElementById('email').value;
    const mobile = document.getElementById('mobile').value;
    const city = document.getElementById('city').value;
    
    const contactData = {
        fullName: fullName,
        email: email,
        mobileNumber: mobile,
        city: city
    };
    
    try {
        const response = await fetch('/api/contact-forms', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(contactData)
        });
        
        if (response.ok) {
            alert('Thank you for contacting us! We will get back to you soon.');
            contactForm.reset();
        } else {
            alert('There was an error submitting your form. Please try again.');
        }
    } catch (error) {
        console.error('Error submitting contact form:', error);
        alert('There was an error submitting your form. Please try again.');
    }
});

// Handle newsletter subscription
newsletterForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('newsletter-email').value;
    
    const subscriberData = {
        email: email
    };
    
    try {
        const response = await fetch('/api/subscribers', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(subscriberData)
        });
        
        if (response.ok) {
            alert('Thank you for subscribing to our newsletter!');
            newsletterForm.reset();
        } else if (response.status === 409) {
            alert('This email is already subscribed to our newsletter.');
        } else {
            alert('There was an error subscribing. Please try again.');
        }
    } catch (error) {
        console.error('Error subscribing to newsletter:', error);
        alert('There was an error subscribing. Please try again.');
    }
});

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    fetchProjects();
    fetchClients();
});
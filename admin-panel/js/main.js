// API Configuration
const API_URL = 'http://localhost:5000/api';

// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadDashboard();
    setupNavigation();
});

// Navigation Setup
function setupNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.getAttribute('data-page');
            showPage(pageId);

            // Update active nav
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Load page data
            loadPageData(pageId);
        });
    });
}

// Show Login Page
function showLoginPage() {
    showPage('login');
}

// Toggle between Login and Signup
function toggleAuthForm() {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    
    loginForm.classList.toggle('active');
    signupForm.classList.toggle('active');
    
    event.preventDefault();
}

// Handle Login
function handleLogin(event) {
    event.preventDefault();
    showPage('dashboard');
    navLinks.forEach(l => l.classList.remove('active'));
    document.querySelector('[data-page="dashboard"]').classList.add('active');
    loadDashboard();
}

// Handle Signup
function handleSignup(event) {
    event.preventDefault();
    alert('Sign up successful! Please login to continue.');
    toggleAuthForm();
}

// Skip Welcome and go to Dashboard
function skipWelcome() {
    showPage('dashboard');
    navLinks.forEach(l => l.classList.remove('active'));
    document.querySelector('[data-page="dashboard"]').classList.add('active');
    loadDashboard();
}

// Show/Hide Pages
function showPage(pageId) {
    pages.forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// Load Page Data
function loadPageData(pageId) {
    switch(pageId) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'complaints':
            loadComplaints();
            break;
        case 'notices':
            loadNotices();
            break;
        case 'events':
            loadEvents();
            break;
        case 'maintenance':
            loadMaintenance();
            break;
        case 'permissions':
            loadPermissions();
            break;
        case 'residents':
            loadResidents();
            break;
    }
}

// Utility Functions
async function fetchData(endpoint) {
    try {
        const response = await fetch(`${API_URL}${endpoint}`);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Error fetching data:', error);
        return null;
    }
}

async function postData(endpoint, data) {
    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Error posting data:', error);
        return null;
    }
}

async function updateData(endpoint, data) {
    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Error updating data:', error);
        return null;
    }
}

async function deleteData(endpoint) {
    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Error deleting data:', error);
        return null;
    }
}

// Status Badge Generator
function getStatusBadge(status) {
    const badges = {
        'Pending': '<span class="badge badge-pending">Pending</span>',
        'In Progress': '<span class="badge badge-in-progress">In Progress</span>',
        'Resolved': '<span class="badge badge-resolved">Resolved</span>',
        'Awaiting': '<span class="badge badge-awaiting">Awaiting</span>',
        'Verification': '<span class="badge badge-verification">Verification</span>',
        'Approved': '<span class="badge badge-approved">Approved</span>',
        'Rejected': '<span class="badge badge-rejected">Rejected</span>',
        'Scheduled': '<span class="badge badge-scheduled">Scheduled</span>',
        'Completed': '<span class="badge badge-completed">Completed</span>'
    };
    return badges[status] || status;
}

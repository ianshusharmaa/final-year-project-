// Complaints Functions
function setupComplaintForm() {
    const form = document.getElementById('complaint-form');
    if (form) {
        form.onsubmit = async (e) => {
            e.preventDefault();
            
            const complaint = {
                ticket: '#CMP-' + Math.floor(Math.random() * 9000) + 1000,
                resident: 'Anshu',
                category: document.getElementById('complaint-category').value,
                title: document.getElementById('complaint-title').value,
                description: document.getElementById('complaint-description').value,
                status: 'Pending',
                updated: 'Just now'
            };

            const result = await postData('/complaints', complaint);
            if (result) {
                alert('Complaint submitted successfully!');
                form.reset();
            }
        };
    }
}

async function loadComplaints() {
    const complaints = await fetchData('/complaints');
    if (complaints) {
        const complaintsList = document.getElementById('complaints-list');
        complaintsList.innerHTML = complaints.map(complaint => `
            <div class="complaint-card">
                <div class="complaint-header">
                    <div>
                        <p class="complaint-ticket">${complaint.ticket}</p>
                        <h3 class="complaint-title">${complaint.category}</h3>
                    </div>
                    <div class="complaint-status ${complaint.status.toLowerCase().replace(' ', '-')}">${complaint.status}</div>
                </div>
                <p class="complaint-meta">Filed on ${complaint.updated} | Category: ${complaint.category}</p>
                <p class="complaint-description">${complaint.description || 'No description provided'}</p>
                <div class="complaint-actions">
                    <button class="complaint-delete" onclick="deleteComplaint(${complaint.id})">Delete</button>
                </div>
            </div>
        `).join('');
    }
}

async function deleteComplaint(id) {
    if (confirm('Are you sure you want to delete this complaint?')) {
        await deleteData(`/complaints/${id}`);
        loadComplaints();
    }
}

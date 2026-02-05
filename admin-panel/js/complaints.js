// Complaints Functions
async function loadComplaints() {
    const complaints = await fetchData('/complaints');
    if (complaints) {
        const complaintsList = document.getElementById('complaints-list');
        complaintsList.innerHTML = complaints.map(complaint => `
            <tr>
                <td><strong>${complaint.ticket}</strong></td>
                <td>${complaint.resident}</td>
                <td>${complaint.category}</td>
                <td>${getStatusBadge(complaint.status)}</td>
                <td>${complaint.updated}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-small btn-edit" onclick="editComplaint(${complaint.id})">Edit</button>
                        <button class="btn-small btn-danger" onclick="deleteComplaint(${complaint.id})">Delete</button>
                    </div>
                </td>
            </tr>
        `).join('');
    }
}

async function editComplaint(id) {
    const newStatus = prompt('Enter new status (Pending/In Progress/Resolved):');
    if (newStatus) {
        await updateData(`/complaints/${id}`, { status: newStatus });
        loadComplaints();
    }
}

async function deleteComplaint(id) {
    if (confirm('Are you sure you want to delete this complaint?')) {
        await deleteData(`/complaints/${id}`);
        loadComplaints();
    }
}

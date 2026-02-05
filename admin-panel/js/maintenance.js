// Maintenance Functions
async function loadMaintenance() {
    const maintenance = await fetchData('/maintenance');
    if (maintenance) {
        const maintList = document.getElementById('maintenance-list');
        maintList.innerHTML = maintenance.map(maint => `
            <tr>
                <td><strong>${maint.title}</strong></td>
                <td>${maint.assignedTo}</td>
                <td>${getStatusBadge(maint.status)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-small btn-edit" onclick="editMaintenance(${maint.id})">Edit</button>
                        <button class="btn-small btn-danger" onclick="deleteMaintenance(${maint.id})">Delete</button>
                    </div>
                </td>
            </tr>
        `).join('');
    }
}

async function editMaintenance(id) {
    const newStatus = prompt('Enter new status (Pending/Scheduled/Completed):');
    if (newStatus) {
        await updateData(`/maintenance/${id}`, { status: newStatus });
        loadMaintenance();
    }
}

async function deleteMaintenance(id) {
    if (confirm('Are you sure you want to delete this maintenance task?')) {
        await deleteData(`/maintenance/${id}`);
        loadMaintenance();
    }
}

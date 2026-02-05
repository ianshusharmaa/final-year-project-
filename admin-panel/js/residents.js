// Residents Functions
async function loadResidents() {
    const residents = await fetchData('/residents');
    if (residents) {
        const residentsList = document.getElementById('residents-list');
        residentsList.innerHTML = residents.map(resident => `
            <tr>
                <td><strong>${resident.name}</strong></td>
                <td>${resident.flat}</td>
                <td>${resident.phone}</td>
                <td>${resident.email}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-small btn-edit" onclick="editResident(${resident.id})">Edit</button>
                        <button class="btn-small btn-danger" onclick="deleteResident(${resident.id})">Delete</button>
                    </div>
                </td>
            </tr>
        `).join('');
    }
}

async function editResident(id) {
    const newName = prompt('Enter new resident name:');
    if (newName) {
        await updateData(`/residents/${id}`, { name: newName });
        loadResidents();
    }
}

async function deleteResident(id) {
    if (confirm('Are you sure you want to delete this resident?')) {
        await deleteData(`/residents/${id}`);
        loadResidents();
    }
}

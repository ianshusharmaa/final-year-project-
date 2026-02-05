// Permissions Functions
function setupPermissionForm() {
    const form = document.getElementById('permission-form');
    if (form) {
        form.onsubmit = async (e) => {
            e.preventDefault();
            
            const datetime = new Date(document.getElementById('permission-datetime').value);
            const permission = {
                type: document.getElementById('permission-type').value + ': ' + document.getElementById('permission-name').value,
                flat: 'Flat B-203',
                time: datetime.toLocaleTimeString(),
                status: 'Awaiting'
            };

            const result = await postData('/permissions', permission);
            if (result) {
                alert('Permission request submitted successfully!');
                form.reset();
            }
        };
    }
}

async function loadPermissions() {
    const permissions = await fetchData('/permissions');
    if (permissions) {
        const permsList = document.getElementById('permissions-list');
        permsList.innerHTML = permissions.map(perm => `
            <div class="permission-card">
                <div class="permission-info">
                    <h4>${perm.type}</h4>
                    <p>${perm.flat} • ${perm.time}</p>
                </div>
                <div class="permission-status permission-status-${perm.status.toLowerCase()}">${perm.status}</div>
            </div>
        `).join('');
    }
}

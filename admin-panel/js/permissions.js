// Permissions Functions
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
                <div class="permission-actions">
                    <span class="permission-status permission-status-${perm.status.toLowerCase()}">${perm.status}</span>
                </div>
            </div>
        `).join('');
    }
}

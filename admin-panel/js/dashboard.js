// Dashboard Functions
async function loadDashboard() {
    // Load recent complaints
    const complaints = await fetchData('/complaints');
    if (complaints) {
        const recentComplaints = document.getElementById('recent-complaints');
        recentComplaints.innerHTML = complaints.slice(0, 3).map(complaint => `
            <tr>
                <td><strong>${complaint.ticket}</strong></td>
                <td>${complaint.resident}</td>
                <td>${complaint.category}</td>
                <td>${getStatusBadge(complaint.status)}</td>
                <td>${complaint.updated}</td>
            </tr>
        `).join('');
    }

    // Load pending permissions
    const permissions = await fetchData('/permissions');
    if (permissions) {
        const pendingPerms = document.getElementById('pending-permissions');
        pendingPerms.innerHTML = permissions.slice(0, 3).map(perm => `
            <div class="permission-item">
                <div class="permission-info">
                    <h4>${perm.type}</h4>
                    <p>${perm.flat} • ${perm.time}</p>
                </div>
                <div>${getStatusBadge(perm.status)}</div>
            </div>
        `).join('');
    }

    // Load recent notices
    const notices = await fetchData('/notices');
    if (notices) {
        const recentNotices = document.getElementById('recent-notices');
        recentNotices.innerHTML = notices.slice(0, 3).map(notice => `
            <div class="notice-item">
                <h4>${notice.title}</h4>
                <p>${notice.date} • ${notice.time || notice.location || ''}</p>
                <div class="notice-type ${notice.type.toLowerCase()}">${notice.type}</div>
            </div>
        `).join('');
    }

    // Load maintenance queue
    const maintenance = await fetchData('/maintenance');
    if (maintenance) {
        const maintQueue = document.getElementById('maintenance-queue');
        maintQueue.innerHTML = maintenance.slice(0, 3).map(maint => `
            <div class="maintenance-item">
                <div class="maintenance-info">
                    <h4>${maint.title}</h4>
                    <p>Assigned to: ${maint.assignedTo}</p>
                </div>
                <div>${getStatusBadge(maint.status)}</div>
            </div>
        `).join('');
    }

    // Load upcoming events
    const events = await fetchData('/events');
    if (events) {
        const upcomingEvents = document.getElementById('upcoming-events');
        upcomingEvents.innerHTML = events.map(event => `
            <div class="event-card">
                <p class="event-date">${event.date}</p>
                <h4>${event.title}</h4>
                <p>${event.time} • ${event.location}</p>
                <div class="event-status ${event.status.toLowerCase()}">${event.status}</div>
            </div>
        `).join('');
    }
}

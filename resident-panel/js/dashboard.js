// Dashboard Functions
async function loadDashboard() {
    // Load recent complaints
    const complaints = await fetchData('/complaints');
    if (complaints) {
        const recentComplaints = document.getElementById('recent-complaints');
        recentComplaints.innerHTML = complaints.slice(0, 3).map(complaint => `
            <div class="complaint-item">
                <div class="complaint-info">
                    <h4>${complaint.category}</h4>
                    <p>#${complaint.ticket} • Filed on ${complaint.updated}</p>
                </div>
                <div>${getStatusBadge(complaint.status)}</div>
            </div>
        `).join('');
    }

    // Load my permissions
    const permissions = await fetchData('/permissions');
    if (permissions) {
        const myPerms = document.getElementById('my-permissions-widget');
        myPerms.innerHTML = permissions.slice(0, 3).map(perm => `
            <div class="permission-item">
                <div class="permission-info">
                    <h4>${perm.type}</h4>
                    <p>${perm.flat} • ${perm.time}</p>
                </div>
                <div>${getStatusBadge(perm.status)}</div>
            </div>
        `).join('');
    }

    // Load announcements
    const notices = await fetchData('/notices');
    if (notices) {
        const latestAnnouncements = document.getElementById('latest-announcements');
        latestAnnouncements.innerHTML = notices.slice(0, 3).map(notice => `
            <div class="announcement-item">
                <h4>${notice.title}</h4>
                <p>${notice.date} ${notice.time || ''}</p>
                <div class="announcement-type ${notice.type.toLowerCase()}">${notice.type}</div>
            </div>
        `).join('');
    }

    // Load events
    const events = await fetchData('/events');
    if (events) {
        const upcomingEvents = document.getElementById('upcoming-events-widget');
        upcomingEvents.innerHTML = events.slice(0, 2).map(event => `
            <div class="event-card">
                <p class="event-date">${event.date}</p>
                <h4>${event.title}</h4>
                <p>${event.time}</p>
                <div class="event-status ${event.status.toLowerCase()}">${event.status}</div>
            </div>
        `).join('');
    }
}

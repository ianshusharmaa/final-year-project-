// Announcements Functions
async function loadAnnouncements() {
    const notices = await fetchData('/notices');
    if (notices) {
        const announcementsList = document.getElementById('announcements-list');
        announcementsList.innerHTML = notices.map(notice => `
            <div class="announcement-card">
                <div class="announcement-header">
                    <h3 class="announcement-title">${notice.title}</h3>
                    <span class="announcement-type-badge announcement-type-${notice.type.toLowerCase()}">${notice.type}</span>
                </div>
                <p class="announcement-meta">${notice.date} ${notice.time || ''} ${notice.location || ''}</p>
                <p class="announcement-description">${notice.description || ''}</p>
            </div>
        `).join('');
    }
}

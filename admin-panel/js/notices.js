// Notices Functions
async function loadNotices() {
    const notices = await fetchData('/notices');
    if (notices) {
        const noticesList = document.getElementById('notices-list');
        noticesList.innerHTML = notices.map(notice => `
            <div class="notice-card">
                <div class="notice-header">
                    <h3 class="notice-title">${notice.title}</h3>
                    <span class="notice-type-badge notice-type-${notice.type.toLowerCase()}">${notice.type}</span>
                </div>
                <p class="notice-meta">${notice.date} ${notice.time ? '• ' + notice.time : ''} ${notice.location ? '• ' + notice.location : ''}</p>
                <p class="notice-description">${notice.description || ''}</p>
                <div class="notice-actions">
                    <button class="notice-edit" onclick="editNotice(${notice.id})">Edit</button>
                    <button class="notice-delete" onclick="deleteNotice(${notice.id})">Delete</button>
                </div>
            </div>
        `).join('');
    }
}

async function editNotice(id) {
    const newTitle = prompt('Enter new title:');
    if (newTitle) {
        await updateData(`/notices/${id}`, { title: newTitle });
        loadNotices();
    }
}

async function deleteNotice(id) {
    if (confirm('Are you sure you want to delete this notice?')) {
        await deleteData(`/notices/${id}`);
        loadNotices();
    }
}

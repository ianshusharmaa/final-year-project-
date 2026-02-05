// Events Functions
async function loadEvents() {
    const events = await fetchData('/events');
    if (events) {
        const eventsList = document.getElementById('events-list');
        eventsList.innerHTML = events.map(event => `
            <div class="event-card">
                <p class="event-date">${event.date}</p>
                <h4 class="event-title">${event.title}</h4>
                <div class="event-details">
                    <p>⏰ ${event.time}</p>
                    <p>📍 ${event.location}</p>
                </div>
                <span class="event-status ${event.status.toLowerCase()}">${event.status}</span>
                <div class="event-actions">
                    <button class="event-edit" onclick="editEvent(${event.id})">Edit</button>
                    <button class="event-delete" onclick="deleteEvent(${event.id})">Delete</button>
                </div>
            </div>
        `).join('');
    }
}

async function editEvent(id) {
    const newTitle = prompt('Enter new event title:');
    if (newTitle) {
        await updateData(`/events/${id}`, { title: newTitle });
        loadEvents();
    }
}

async function deleteEvent(id) {
    if (confirm('Are you sure you want to delete this event?')) {
        await deleteData(`/events/${id}`);
        loadEvents();
    }
}

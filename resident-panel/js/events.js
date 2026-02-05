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
            </div>
        `).join('');
    }
}

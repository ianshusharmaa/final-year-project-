const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Sample Data (In-memory database)
let complaints = [
  { id: 1, ticket: '#CMP-2191', resident: 'Aditi Sharma', category: 'Plumbing', status: 'Pending', updated: 'Today', description: 'Water leakage in kitchen' },
  { id: 2, ticket: '#CMP-2188', resident: 'Rohan Mehta', category: 'Lift', status: 'In Progress', updated: 'Yesterday', description: 'Lift not working' },
  { id: 3, ticket: '#CMP-2180', resident: 'Fatima Khan', category: 'Security', status: 'Resolved', updated: '2 days ago', description: 'Security concern' }
];

let notices = [
  { id: 1, title: 'Water supply shutdown', date: 'Feb 10', time: '9:00 AM - 12:00 PM', type: 'Society', description: 'Maintenance work' },
  { id: 2, title: 'Parking slot repainting', date: 'Feb 12', location: 'Block B basement', type: 'Maintenance', description: 'Floor repainting' },
  { id: 3, title: 'Community meet', date: 'Feb 15', time: '6:00 PM', location: 'clubhouse', type: 'Event', description: 'Monthly meet' }
];

let permissions = [
  { id: 1, type: 'Delivery: Amazon', flat: 'Flat B-203', time: '4:00 PM', status: 'Awaiting', guest: 'Guest' },
  { id: 2, type: 'Guest: Raj Verma', flat: 'Flat C-110', time: '6:30 PM', status: 'Verification', guest: 'Guest' },
  { id: 3, type: 'Service: AC Repair', flat: 'Flat A-412', time: '1:00 PM', status: 'Approved', service: 'Service' }
];

let events = [
  { id: 1, date: 'FEB 08', title: 'Blood Donation Camp', time: '10:00 AM', location: 'Community Hall', status: 'Open' },
  { id: 2, date: 'FEB 14', title: 'Kids Sports Day', time: '4:00 PM', location: 'Ground', status: 'Confirmed' },
  { id: 3, date: 'FEB 20', title: 'Annual Budget Meet', time: '7:00 PM', location: 'Clubhouse', status: 'Planning' }
];

let maintenance = [
  { id: 1, title: 'Generator service', assignedTo: 'PowerTech', status: 'Scheduled' },
  { id: 2, title: 'Garden irrigation', assignedTo: 'GreenCare', status: 'Pending' },
  { id: 3, title: 'Fire safety inspection', assignedTo: 'SafeGuard', status: 'Completed' }
];

let residents = [
  { id: 1, name: 'Aditi Sharma', flat: 'A-101', phone: '9876543210', email: 'aditi@email.com' },
  { id: 2, name: 'Rohan Mehta', flat: 'B-202', phone: '9876543211', email: 'rohan@email.com' },
  { id: 3, name: 'Fatima Khan', flat: 'C-303', phone: '9876543212', email: 'fatima@email.com' }
];

// COMPLAINTS ROUTES
app.get('/api/complaints', (req, res) => {
  res.json(complaints);
});

app.post('/api/complaints', (req, res) => {
  const newComplaint = {
    id: complaints.length + 1,
    ...req.body,
    updated: 'Just now'
  };
  complaints.push(newComplaint);
  res.json(newComplaint);
});

app.put('/api/complaints/:id', (req, res) => {
  const complaint = complaints.find(c => c.id === parseInt(req.params.id));
  if (complaint) {
    Object.assign(complaint, req.body);
    res.json(complaint);
  }
});

app.delete('/api/complaints/:id', (req, res) => {
  complaints = complaints.filter(c => c.id !== parseInt(req.params.id));
  res.json({ message: 'Complaint deleted' });
});

// NOTICES ROUTES
app.get('/api/notices', (req, res) => {
  res.json(notices);
});

app.post('/api/notices', (req, res) => {
  const newNotice = {
    id: notices.length + 1,
    ...req.body
  };
  notices.push(newNotice);
  res.json(newNotice);
});

// PERMISSIONS ROUTES
app.get('/api/permissions', (req, res) => {
  res.json(permissions);
});

app.post('/api/permissions', (req, res) => {
  const newPermission = {
    id: permissions.length + 1,
    ...req.body
  };
  permissions.push(newPermission);
  res.json(newPermission);
});

app.put('/api/permissions/:id', (req, res) => {
  const permission = permissions.find(p => p.id === parseInt(req.params.id));
  if (permission) {
    Object.assign(permission, req.body);
    res.json(permission);
  }
});

// EVENTS ROUTES
app.get('/api/events', (req, res) => {
  res.json(events);
});

app.post('/api/events', (req, res) => {
  const newEvent = {
    id: events.length + 1,
    ...req.body
  };
  events.push(newEvent);
  res.json(newEvent);
});

// MAINTENANCE ROUTES
app.get('/api/maintenance', (req, res) => {
  res.json(maintenance);
});

app.post('/api/maintenance', (req, res) => {
  const newMaint = {
    id: maintenance.length + 1,
    ...req.body
  };
  maintenance.push(newMaint);
  res.json(newMaint);
});

app.put('/api/maintenance/:id', (req, res) => {
  const maint = maintenance.find(m => m.id === parseInt(req.params.id));
  if (maint) {
    Object.assign(maint, req.body);
    res.json(maint);
  }
});

// RESIDENTS ROUTES
app.get('/api/residents', (req, res) => {
  res.json(residents);
});

app.post('/api/residents', (req, res) => {
  const newResident = {
    id: residents.length + 1,
    ...req.body
  };
  residents.push(newResident);
  res.json(newResident);
});

// DASHBOARD STATS
app.get('/api/dashboard/stats', (req, res) => {
  res.json({
    residents: residents.length,
    openComplaints: complaints.filter(c => c.status === 'Pending' || c.status === 'In Progress').length,
    pendingMaintenance: maintenance.filter(m => m.status === 'Pending').length,
    upcomingEvents: events.length
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});

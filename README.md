# Society Hub - Complete Setup Guide

## Project Overview
Society Hub is a web-based application with separate Admin and Resident panels to manage complaints, notices, permissions, events, and maintenance efficiently.

**Features:**
- ✅ Admin Dashboard & Management Panel
- ✅ Resident Portal & Dashboard
- ✅ Complaint Management System
- ✅ Notices & Announcements
- ✅ Event Management
- ✅ Permission Request System
- ✅ Maintenance Tracking
- ✅ External CSS Files (No Inline Styles)
- ✅ Separate Ports for Admin & Resident Panels

---

## Project Structure
```
society-hub/
├── backend/               # Node.js Express Server (Port 5000)
│   ├── package.json
│   └── server.js
├── admin-panel/          # Admin Dashboard (Port 5173)
│   ├── index.html
│   ├── css/
│   │   ├── style.css
│   │   ├── dashboard.css
│   │   ├── complaints.css
│   │   ├── notices.css
│   │   ├── events.css
│   │   ├── permissions.css
│   │   └── maintenance.css
│   └── js/
│       ├── main.js
│       ├── dashboard.js
│       ├── complaints.js
│       ├── notices.js
│       ├── events.js
│       ├── maintenance.js
│       ├── permissions.js
│       └── residents.js
└── resident-panel/       # Resident Portal (Port 5174)
    ├── index.html
    ├── css/
    │   ├── style.css
    │   ├── dashboard.css
    │   ├── complaints.css
    │   ├── permissions.css
    │   ├── announcements.css
    │   └── events.css
    └── js/
        ├── main.js
        ├── dashboard.js
        ├── complaints.js
        ├── announcements.js
        ├── events.js
        └── permissions.js
```

---

## Installation & Setup

### Step 1: Install Node.js Dependencies (Backend)
```bash
cd backend
npm install
```

### Step 2: Start Backend Server (Port 5000)
```bash
cd backend
npm start
```
The server will run on `http://localhost:5000`

### Step 3: Open Admin Panel (Port 5173)
Install a simple HTTP server or use Live Server extension in VS Code:

**Option A: Using Python**
```bash
cd admin-panel
python -m http.server 5173
```

**Option B: Using Node.js http-server**
```bash
npm install -g http-server
cd admin-panel
http-server -p 5173
```

**Option C: VS Code Live Server**
- Install "Live Server" extension in VS Code
- Right-click on `admin-panel/index.html` → "Open with Live Server"
- Change port to 5173 in settings

Access Admin Panel: `http://localhost:5173`

### Step 4: Open Resident Panel (Port 5174)
```bash
cd resident-panel
http-server -p 5174
```
or use Python:
```bash
cd resident-panel
python -m http.server 5174
```

Access Resident Portal: `http://localhost:5174`

---

## Features & Modules

### Admin Panel Features:
1. **Dashboard** - Overview with stats and recent activities
2. **Complaints Management** - View, edit, and resolve complaints
3. **Notices & Announcements** - Create and manage notices
4. **Events** - Create and manage society events
5. **Maintenance** - Track and manage maintenance tasks
6. **Permissions** - Review resident permission requests
7. **Residents** - Manage resident information
8. **Reports & Payments** - (Ready for future implementation)

### Resident Portal Features:
1. **Dashboard** - Quick overview of complaints, permissions, and events
2. **Raise Complaint** - Submit complaints to management
3. **My Complaints** - View complaint status and history
4. **Announcements** - View society notices and announcements
5. **Events** - View and register for events
6. **Request Permission** - Request delivery/guest/service permissions
7. **My Permissions** - Track permission status
8. **Payments** - (Ready for future implementation)

---

## API Endpoints

### Backend Server (http://localhost:5000/api)

**Complaints:**
- `GET /complaints` - Get all complaints
- `POST /complaints` - Create new complaint
- `PUT /complaints/:id` - Update complaint
- `DELETE /complaints/:id` - Delete complaint

**Notices:**
- `GET /notices` - Get all notices
- `POST /notices` - Create new notice

**Permissions:**
- `GET /permissions` - Get all permissions
- `POST /permissions` - Create permission request
- `PUT /permissions/:id` - Update permission

**Events:**
- `GET /events` - Get all events
- `POST /events` - Create new event

**Maintenance:**
- `GET /maintenance` - Get all maintenance tasks
- `POST /maintenance` - Create maintenance task
- `PUT /maintenance/:id` - Update maintenance task

**Residents:**
- `GET /residents` - Get all residents
- `POST /residents` - Add new resident

**Dashboard:**
- `GET /dashboard/stats` - Get statistics

---

## Technologies Used

- **Backend:** Node.js, Express.js
- **Frontend:** HTML5, CSS3, JavaScript (ES6)
- **Styling:** External CSS Files (No inline styles)
- **Architecture:** Client-Server with REST API

---

## CSS Files Organization

Each page/feature has its own dedicated CSS file:
- `style.css` - Global styles, layout, typography, sidebar
- `dashboard.css` - Dashboard-specific styles
- `complaints.css` - Complaints page styles
- `notices.css` (Admin) / `announcements.css` (Resident) - Notices styles
- `events.css` - Events page styles
- `permissions.css` - Permissions page styles
- `maintenance.css` (Admin) - Maintenance page styles

---

## Quick Start Commands

### Terminal 1 (Backend)
```bash
cd d:\8th sem final project\society-hub\backend
npm install
npm start
```

### Terminal 2 (Admin Panel)
```bash
cd d:\8th sem final project\society-hub\admin-panel
python -m http.server 5173
```

### Terminal 3 (Resident Panel)
```bash
cd d:\8th sem final project\society-hub\resident-panel
python -m http.server 5174
```

---

## Default Login Credentials
- **Admin Username:** anshu
- **Admin Password:** admin123
- **Resident Username:** resident
- **Resident Password:** resident123

---

## Notes
- All CSS is external (no inline styles)
- Backend runs on port 5000
- Admin Panel runs on port 5173
- Resident Panel runs on port 5174
- CORS is enabled for cross-origin requests
- Data is stored in memory (backend)

---

## Future Enhancements
- Database integration (MongoDB/MySQL)
- User authentication & JWT
- Email notifications
- File uploads
- Payment gateway integration
- SMS notifications
- Mobile app

---

## Support
For any issues or questions, refer to the README files in individual folders.

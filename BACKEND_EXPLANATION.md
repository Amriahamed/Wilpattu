# Backend Explanation for Wilpattu National Park Website

## What is a Backend and Why Do You Need It?

### Current Situation (Frontend Only)
Your website currently has:
- ✅ **Frontend**: HTML, CSS, JavaScript that runs in the browser
- ❌ **Backend**: No server to process data

**Problem**: When users submit forms (Contact Us, Camping Booking), the data goes nowhere - it just shows a fake success message!

### What a Backend Does

A **backend** is a server that:
1. **Receives data** from your frontend (form submissions)
2. **Processes and validates** the data
3. **Stores data** in a database
4. **Sends responses** back to the frontend (success/error messages)
5. **Can send emails** (like notification emails)
6. **Manages bookings** and prevents double bookings

## How Frontend and Backend Work Together

```
User fills form → Frontend (JavaScript) → Backend (Server) → Database
                                                      ↓
User sees message ← Frontend ← Backend response ←
```

### Example Flow:

1. **User visits website** → Frontend (HTML/CSS/JS) loads in browser
2. **User fills contact form** → Data stays in browser
3. **User clicks "Submit"** → JavaScript sends data to backend server
4. **Backend receives data** → Validates, saves to database, maybe sends email
5. **Backend responds** → Sends success/error message back
6. **Frontend shows result** → User sees confirmation message

## Architecture Overview

### Frontend (What You Have)
- HTML files (pages)
- CSS (styling)
- JavaScript (interactivity, form handling)

### Backend (What We're Adding)
- **Node.js Server** - Runs on your computer/server
- **Express.js** - Web framework (makes building APIs easy)
- **Database** - Stores form submissions (starting with JSON file, can upgrade to MySQL/MongoDB)
- **API Endpoints** - URLs that receive form data (like `/api/contact`, `/api/camping-booking`)

## Files We're Creating

1. **server.js** - Main backend server file
2. **package.json** - Lists all dependencies (like Express)
3. **data/** folder - Stores form submissions (JSON files)
4. **Updated script.js** - Now sends data to backend

## How to Run

1. Install Node.js (if not installed)
2. Install dependencies: `npm install`
3. Start server: `node server.js`
4. Open website in browser (usually at http://localhost:3000)

## Next Steps (Optional Improvements)

- Add email notifications (using Nodemailer)
- Add real database (MySQL, PostgreSQL, or MongoDB)
- Add user authentication
- Add booking management system
- Add admin dashboard to view submissions



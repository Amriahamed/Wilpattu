# Wilpattu National Park Website

A beautiful website for Wilpattu National Park with both frontend and backend functionality.

## 🌟 Features

- **Frontend**: Modern, responsive HTML/CSS/JavaScript website
- **Backend**: Node.js/Express server for handling form submissions
- **Contact Form**: Visitors can send inquiries
- **Camping Booking**: Users can book camping spots

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** installed (version 14 or higher)
  - Download from: https://nodejs.org/
  - To check if installed: Open terminal and type `node --version`

## 🚀 Getting Started

### Step 1: Install Dependencies

Open terminal/command prompt in this folder and run:

```bash
npm install
```

This will install all required packages (Express, CORS, Body-parser).

### Step 2: Start the Backend Server

```bash
node server.js
```

You should see:
```
✅ Wilpattu National Park Backend Server is running!
📍 Server: http://localhost:3000
```

### Step 3: Open Your Website

Open your browser and go to:
```
http://localhost:3000/Home.html
```

## 📁 Project Structure

```
wilpattu-park/
│
├── Frontend Files (HTML/CSS/JS)
│   ├── Home.html
│   ├── Contactus.html
│   ├── Camping.html
│   ├── styles.css
│   └── script.js
│
├── Backend Files
│   ├── server.js          # Main backend server
│   └── package.json       # Dependencies
│
├── Data Storage
│   └── data/              # Created automatically
│       ├── contacts.json  # Contact form submissions
│       └── bookings.json  # Camping bookings
│
└── Documentation
    ├── README.md
    └── BACKEND_EXPLANATION.md
```

## 🔌 API Endpoints

The backend provides these API endpoints:

### POST /api/contact
Handles contact form submissions

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Inquiry",
  "message": "Hello, I have a question..."
}
```

### POST /api/camping-booking
Handles camping booking requests

**Request Body:**
```json
{
  "quantity": "2",
  "camp-name": "John Doe",
  "camp-address": "123 Main St",
  "camp-email": "john@example.com",
  "camp-phone": "0712345678",
  "camp-date": "2024-12-25"
}
```

### GET /api/contacts
Get all contact submissions (for admin)

### GET /api/bookings
Get all bookings (for admin)

## 📊 Viewing Submissions

To view stored submissions:

1. **Using Browser**: Go to `http://localhost:3000/api/contacts` or `http://localhost:3000/api/bookings`
2. **Using Files**: Check the `data/` folder for JSON files

## 🔧 How It Works

### Frontend → Backend Flow

1. **User fills form** on website
2. **JavaScript** collects form data
3. **Sends POST request** to backend API
4. **Backend validates** and saves data
5. **Backend responds** with success/error
6. **Frontend shows** notification to user

### Example Request Flow

```
Contact Form Submission:
┌─────────────┐      POST /api/contact      ┌─────────────┐
│  Browser    │ ──────────────────────────> │   Server    │
│  (Frontend) │                              │  (Backend)  │
│             │ <──────────────────────────  │             │
└─────────────┘      JSON Response          └─────────────┘
                             │
                             ▼
                      ┌─────────────┐
                      │   Database  │
                      │  (JSON File)│
                      └─────────────┘
```

## 🛠️ Troubleshooting

### Server won't start?
- Make sure Node.js is installed: `node --version`
- Install dependencies: `npm install`
- Check if port 3000 is already in use

### Forms not submitting?
- Make sure backend server is running (`node server.js`)
- Check browser console for errors (F12 → Console)
- Verify you're accessing the site via `http://localhost:3000` (not `file://`)

### Data not saving?
- Check if `data/` folder exists (it's created automatically)
- Check server console for error messages

## 🔐 Security Notes

⚠️ **For Production Use:**
- Add authentication for admin endpoints
- Use a real database (MySQL, PostgreSQL, MongoDB)
- Add rate limiting to prevent spam
- Validate and sanitize all inputs
- Use HTTPS
- Add CSRF protection

## 📝 Next Steps

Consider adding:
- Email notifications when forms are submitted
- Admin dashboard to manage bookings
- User authentication
- Database integration (MySQL/MongoDB)
- Email confirmation system
- Payment integration for bookings

## 📞 Support

For questions or issues, check `BACKEND_EXPLANATION.md` for detailed explanations.

---

© 2024 DWC All Rights Reserved. Developed by Amry.



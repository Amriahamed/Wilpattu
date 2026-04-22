# Quick Start Guide

## 🚀 Get Your Backend Running in 3 Steps

### Step 1: Install Node.js
- If you don't have Node.js: https://nodejs.org/ (Download LTS version)
- Verify installation: Open terminal/command prompt and type:
  ```bash
  node --version
  ```
  You should see a version number like `v18.17.0`

### Step 2: Install Dependencies
In your project folder, open terminal and run:
```bash
npm install
```

This installs:
- Express (web server framework)
- CORS (allows frontend to communicate with backend)
- Body-parser (processes form data)

### Step 3: Start the Server
```bash
node server.js
```

You should see:
```
✅ Wilpattu National Park Backend Server is running!
📍 Server: http://localhost:3000
```

**Keep this terminal window open!** The server must be running for forms to work.

### Step 4: Open Your Website
Open your browser and visit:
```
http://localhost:3000/Home.html
```

Try submitting the contact form or booking form - it will now actually save data!

---

## 📁 Where Data is Stored

All form submissions are saved in:
- `data/contacts.json` - Contact form submissions
- `data/bookings.json` - Camping bookings

These files are created automatically when you submit your first form.

---

## 🧪 Test It Out

1. Go to `http://localhost:3000/Contactus.html`
2. Fill out the contact form
3. Click "Send Message"
4. You should see a success notification
5. Check `data/contacts.json` - your submission is there!

---

## ❓ Common Issues

**"npm: command not found"**
- Node.js is not installed. Install it from nodejs.org

**"Port 3000 already in use"**
- Another program is using port 3000
- Either close that program, or change the PORT in `server.js` (line 13)

**Forms don't submit**
- Make sure the server is running (`node server.js`)
- Check that you're accessing via `http://localhost:3000` (not `file://`)

---

## 🎉 You're Done!

Your website now has a working backend! Forms will actually save data instead of just showing fake messages.

For more detailed information, see `BACKEND_EXPLANATION.md` and `README.md`.



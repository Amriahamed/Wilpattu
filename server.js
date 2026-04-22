/**
 * Backend Server for Wilpattu National Park Website
 * This server handles form submissions from the frontend
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware - These process requests before they reach our routes
app.use(cors()); // Allows frontend to communicate with backend
app.use(bodyParser.json()); // Parses JSON data from requests
app.use(bodyParser.urlencoded({ extended: true })); // Parses form data
app.use(express.static('.')); // Serves your HTML/CSS/JS files

// Create data directory if it doesn't exist
const dataDir = path.join(__dirname, 'data');
fs.mkdir(dataDir, { recursive: true }).catch(console.error);

/**
 * API Endpoint: Handle Contact Form Submissions
 * POST /api/contact
 */
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Validate required fields
        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email format'
            });
        }

        // Create submission object
        const submission = {
            id: Date.now(), // Simple ID based on timestamp
            name,
            email,
            subject,
            message,
            submittedAt: new Date().toISOString()
        };

        // Read existing contacts or create empty array
        const contactsFile = path.join(dataDir, 'contacts.json');
        let contacts = [];
        try {
            const data = await fs.readFile(contactsFile, 'utf8');
            contacts = JSON.parse(data);
        } catch (error) {
            // File doesn't exist yet, that's okay
        }

        // Add new contact
        contacts.push(submission);

        // Save to file
        await fs.writeFile(contactsFile, JSON.stringify(contacts, null, 2));

        // Success response
        res.json({
            success: true,
            message: 'Thank you! Your message has been received. We will get back to you soon.',
            submissionId: submission.id
        });

    } catch (error) {
        console.error('Error processing contact form:', error);
        res.status(500).json({
            success: false,
            message: 'Server error. Please try again later.'
        });
    }
});

/**
 * API Endpoint: Handle Camping Booking Submissions
 * POST /api/camping-booking
 */
app.post('/api/camping-booking', async (req, res) => {
    try {
        const { quantity, 'camp-name': name, 'camp-address': address, 'camp-email': email, 'camp-phone': phone, 'camp-date': date } = req.body;

        // Validate required fields
        if (!quantity || !name || !address || !email || !phone || !date) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email format'
            });
        }

        // Validate phone (should be 10 digits)
        if (!/^[0-9]{10}$/.test(phone)) {
            return res.status(400).json({
                success: false,
                message: 'Phone number must be 10 digits'
            });
        }

        // Validate date (should be in the future)
        const bookingDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (bookingDate < today) {
            return res.status(400).json({
                success: false,
                message: 'Booking date must be in the future'
            });
        }

        // Check if date is already booked (simple check)
        const bookingsFile = path.join(dataDir, 'bookings.json');
        let bookings = [];
        try {
            const data = await fs.readFile(bookingsFile, 'utf8');
            bookings = JSON.parse(data);
            
            // Check for existing bookings on the same date
            const existingBooking = bookings.find(b => b.date === date);
            if (existingBooking) {
                return res.status(409).json({
                    success: false,
                    message: 'Sorry, this date is already booked. Please choose another date.'
                });
            }
        } catch (error) {
            // File doesn't exist yet, that's okay
        }

        // Create booking object
        const booking = {
            id: Date.now(),
            quantity: parseInt(quantity),
            name,
            address,
            email,
            phone,
            date,
            status: 'pending', // pending, confirmed, cancelled
            submittedAt: new Date().toISOString()
        };

        // Add new booking
        bookings.push(booking);

        // Save to file
        await fs.writeFile(bookingsFile, JSON.stringify(bookings, null, 2));

        // Success response
        res.json({
            success: true,
            message: `Thank you! Your camping booking request for ${quantity} camper(s) on ${date} has been received. We will confirm your booking soon.`,
            bookingId: booking.id
        });

    } catch (error) {
        console.error('Error processing camping booking:', error);
        res.status(500).json({
            success: false,
            message: 'Server error. Please try again later.'
        });
    }
});

/**
 * API Endpoint: Get all contact submissions (for admin use)
 * GET /api/contacts
 */
app.get('/api/contacts', async (req, res) => {
    try {
        const contactsFile = path.join(dataDir, 'contacts.json');
        let contacts = [];
        try {
            const data = await fs.readFile(contactsFile, 'utf8');
            contacts = JSON.parse(data);
        } catch (error) {
            // File doesn't exist, return empty array
        }
        res.json({ success: true, contacts });
    } catch (error) {
        console.error('Error fetching contacts:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

/**
 * API Endpoint: Get all bookings (for admin use)
 * GET /api/bookings
 */
app.get('/api/bookings', async (req, res) => {
    try {
        const bookingsFile = path.join(dataDir, 'bookings.json');
        let bookings = [];
        try {
            const data = await fs.readFile(bookingsFile, 'utf8');
            bookings = JSON.parse(data);
        } catch (error) {
            // File doesn't exist, return empty array
        }
        res.json({ success: true, bookings });
    } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`\n✅ Wilpattu National Park Backend Server is running!`);
    console.log(`📍 Server: http://localhost:${PORT}`);
    console.log(`📧 Contact API: http://localhost:${PORT}/api/contact`);
    console.log(`⛺ Booking API: http://localhost:${PORT}/api/camping-booking`);
    console.log(`\n💡 Open your website at: http://localhost:${PORT}/Home.html\n`);
});



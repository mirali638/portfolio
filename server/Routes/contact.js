const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// POST /contact
router.post('/', async (req, res) => {
    try {
        const { rating, message } = req.body;
        if (!rating || !message) {
            return res.status(400).json({ error: 'Rating and message are required.' });
        }
        const contact = new Contact({ rating, message });
        await contact.save();
        res.status(201).json({ message: 'Feedback submitted successfully!' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to submit feedback.' });
    }
});

// GET /contact - Get all feedbacks
router.get('/', async (req, res) => {
    try {
        const feedbacks = await Contact.find().sort({ createdAt: -1 });
        res.json(feedbacks);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch feedbacks.' });
    }
});

module.exports = router; 
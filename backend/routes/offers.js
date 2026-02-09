const express = require('express');
const router = express.Router();
const Offer = require('../models/Offer');

// Get all active offers
router.get('/', async (req, res) => {
    try {
        const offers = await Offer.find({
            active: true,
            validTill: { $gte: new Date() }
        }).sort({ createdAt: -1 });
        res.json(offers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create offer (admin only)
router.post('/', async (req, res) => {
    try {
        const offer = new Offer(req.body);
        const savedOffer = await offer.save();
        res.status(201).json(savedOffer);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update offer (admin only)
router.put('/:id', async (req, res) => {
    try {
        const offer = await Offer.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!offer) {
            return res.status(404).json({ message: 'Offer not found' });
        }
        res.json(offer);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete offer (admin only)
router.delete('/:id', async (req, res) => {
    try {
        const offer = await Offer.findByIdAndDelete(req.params.id);
        if (!offer) {
            return res.status(404).json({ message: 'Offer not found' });
        }
        res.json({ message: 'Offer deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

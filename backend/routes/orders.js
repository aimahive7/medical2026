const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// Get all orders
router.get('/', async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create order (when WhatsApp order is placed)
router.post('/', async (req, res) => {
    try {
        const { patientName, productName, detectedLocation } = req.body;

        if (!patientName || !productName) {
            return res.status(400).json({ message: 'Patient name and product name are required' });
        }

        const order = new Order({
            patientName,
            productName,
            detectedLocation: detectedLocation || 'Nanded, Maharashtra'
        });

        const savedOrder = await order.save();
        res.status(201).json(savedOrder);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update order status
router.put('/:id', async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }
        res.json(order);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;

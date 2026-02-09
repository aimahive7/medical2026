const express = require('express');
const router = express.Router();
const LabTest = require('../models/LabTest');

// Get all active lab tests
router.get('/', async (req, res) => {
    try {
        const { category } = req.query;
        let query = { active: true };

        if (category) query.category = category;

        const labTests = await LabTest.find(query).sort({ name: 1 });
        res.json(labTests);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get single lab test by ID
router.get('/:id', async (req, res) => {
    try {
        const labTest = await LabTest.findById(req.params.id);
        if (!labTest) {
            return res.status(404).json({ message: 'Lab test not found' });
        }
        res.json(labTest);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create lab test (admin only)
router.post('/', async (req, res) => {
    try {
        const labTest = new LabTest(req.body);
        const savedLabTest = await labTest.save();
        res.status(201).json(savedLabTest);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update lab test (admin only)
router.put('/:id', async (req, res) => {
    try {
        const labTest = await LabTest.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!labTest) {
            return res.status(404).json({ message: 'Lab test not found' });
        }
        res.json(labTest);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;

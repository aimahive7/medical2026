const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Get all categories
router.get('/categories', async (req, res) => {
    try {
        const categories = [
            { id: 'medicines', name: 'Medicines', icon: '💊' },
            { id: 'offers', name: 'Offers', icon: '🎁' },
            { id: 'doctors', name: 'Consult Doctors', icon: '👨‍⚕️' },
            { id: 'labtests', name: 'Lab Tests', icon: '🔬' }
        ];
        res.json(categories);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all subcategories for medicines
router.get('/subcategories', async (req, res) => {
    try {
        const subCategories = [
            { id: 'allopathic', name: 'Allopathic', icon: '💉' },
            { id: 'ayurvedic', name: 'Ayurvedic', icon: '🌿' },
            { id: 'homeopathy', name: 'Homeopathy', icon: '🧪' },
            { id: 'vitamins', name: 'Vitamins & Nutrition', icon: '💪' },
            { id: 'cosmetic', name: 'Cosmetic', icon: '✨' },
            { id: 'womencare', name: 'Women Care', icon: '👩' },
            { id: 'babycare', name: 'Baby Care', icon: '👶' },
            { id: 'surgical', name: 'Surgical', icon: '🏥' },
            { id: 'petcare', name: 'Pet Care', icon: '🐾' }
        ];
        res.json(subCategories);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all products with optional category filter
router.get('/', async (req, res) => {
    try {
        const { category, subCategory, search } = req.query;
        let query = { active: true };

        if (category) query.category = category;
        if (subCategory) query.subCategory = subCategory;
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        const products = await Product.find(query).sort({ createdAt: -1 });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get single product by ID
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create product (admin only)
router.post('/', async (req, res) => {
    try {
        const product = new Product(req.body);
        const savedProduct = await product.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update product (admin only)
router.put('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete product (admin only)
router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

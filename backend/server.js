require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Import routes
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const offerRoutes = require('./routes/offers');
const doctorRoutes = require('./routes/doctors');
const labTestRoutes = require('./routes/labtests');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/offers', offerRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/labtests', labTestRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'SHOBHA MEDICAL STORES API is running' });
});

// Store info endpoint
app.get('/api/store-info', (req, res) => {
    res.json({
        name: 'SHOBHA MEDICAL STORES',
        phone: '9028670610',
        whatsapp: '9028670610',
        email: 'shobhamedicalstores01@gmail.com',
        address: 'ND41, SAMBHAJI CHOWK, OPPOSITE VATSALYA HOSPITAL, CIDCO NANDED 431603',
        city: 'Nanded, Maharashtra, India',
        mapLink: 'https://maps.app.goo.gl/4Ucw1ytoVCGYsc6LA'
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`API available at http://localhost:${PORT}/api`);
});

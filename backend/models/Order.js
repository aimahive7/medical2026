const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    patientName: {
        type: String,
        required: true,
        trim: true
    },
    productName: {
        type: String,
        required: true
    },
    detectedLocation: {
        type: String,
        default: 'Nanded, Maharashtra'
    },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'delivered', 'cancelled'],
        default: 'pending'
    }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);

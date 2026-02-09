const mongoose = require('mongoose');

const labTestSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        enum: ['Blood Tests', 'Urine Tests', 'Imaging', 'Health Packages', 'Other'],
        default: 'Other'
    },
    turnaroundTime: {
        type: String,
        default: '24-48 hours'
    },
    active: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

module.exports = mongoose.model('LabTest', labTestSchema);

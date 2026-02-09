const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        enum: ['Medicines', 'Offers', 'Consult Doctors', 'Lab Tests']
    },
    subCategory: {
        type: String,
        enum: ['Allopathic', 'Ayurvedic', 'Homeopathy', 'Vitamins & Nutrition',
            'Cosmetic', 'Women Care', 'Baby Care', 'Surgical', 'Pet Care']
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        default: 0
    },
    image: {
        type: String,
        default: ''
    },
    active: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);

const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    specialty: {
        type: String,
        required: true
    },
    qualification: {
        type: String,
        default: ''
    },
    experience: {
        type: Number,
        default: 0
    },
    consultationFee: {
        type: Number,
        default: 0
    },
    available: {
        type: Boolean,
        default: true
    },
    image: {
        type: String,
        default: ''
    }
}, { timestamps: true });

module.exports = mongoose.model('Doctor', doctorSchema);

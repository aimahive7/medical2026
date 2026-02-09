/**
 * SHOBHA MEDICAL STORES - WhatsApp Integration Module
 */

const WhatsAppService = {
    phoneNumber: '919028670610',
    storeName: 'SHOBHA MEDICAL STORES',

    generateUrl(message) {
        return `https://wa.me/${this.phoneNumber}?text=${encodeURIComponent(message)}`;
    },

    orderProduct(productName, patientName = null, location = null) {
        if (!patientName) {
            patientName = this.promptPatientName();
            if (!patientName) return;
        }
        if (!location) {
            location = window.LocationService?.getLocationText() || 'Nanded, Maharashtra, India';
        }
        const message = `Hello ${this.storeName},\n\nPatient Name: ${patientName}\nProduct: ${productName}\nLocation: ${location}\n\nPlease confirm availability and price.`;
        this.saveOrderToBackend(patientName, productName, location);
        window.open(this.generateUrl(message), '_blank');
    },

    bookDoctor(doctorName, specialty, patientName = null, location = null) {
        if (!patientName) {
            patientName = this.promptPatientName();
            if (!patientName) return;
        }
        if (!location) {
            location = window.LocationService?.getLocationText() || 'Nanded, Maharashtra, India';
        }
        const message = `Hello ${this.storeName},\n\nPatient Name: ${patientName}\nDoctor: ${doctorName}\nSpecialty: ${specialty}\nLocation: ${location}\n\nI would like to book a consultation.`;
        window.open(this.generateUrl(message), '_blank');
    },

    bookLabTest(testName, price, patientName = null, location = null) {
        if (!patientName) {
            patientName = this.promptPatientName();
            if (!patientName) return;
        }
        if (!location) {
            location = window.LocationService?.getLocationText() || 'Nanded, Maharashtra, India';
        }
        const message = `Hello ${this.storeName},\n\nPatient Name: ${patientName}\nLab Test: ${testName}\nPrice: ₹${price}\nLocation: ${location}\n\nPlease confirm availability.`;
        window.open(this.generateUrl(message), '_blank');
    },

    generalInquiry() {
        window.open(this.generateUrl(`Hello ${this.storeName},\n\nI have a query regarding your products/services.\n\n`), '_blank');
    },

    promptPatientName() {
        const storedName = localStorage.getItem('patientName');
        const name = prompt('Please enter patient name:', storedName || '');
        if (name && name.trim()) {
            localStorage.setItem('patientName', name.trim());
            return name.trim();
        }
        return null;
    },

    async saveOrderToBackend(patientName, productName, location) {
        try {
            const API_URL = window.API_URL || 'http://localhost:5000/api';
            await fetch(`${API_URL}/orders`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ patientName, productName, detectedLocation: location })
            });
        } catch (error) {
            console.log('Order tracking skipped');
        }
    }
};

window.WhatsAppService = WhatsAppService;

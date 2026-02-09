require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const Product = require('../models/Product');
const Offer = require('../models/Offer');
const Doctor = require('../models/Doctor');
const LabTest = require('../models/LabTest');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/shobha_medical');
        console.log('MongoDB Connected for seeding');
    } catch (error) {
        console.error('Connection error:', error.message);
        process.exit(1);
    }
};

// Sample Products Data
const products = [
    // Allopathic
    { name: 'Paracetamol 500mg', category: 'Medicines', subCategory: 'Allopathic', description: 'Pain relief and fever reducer. Pack of 10 tablets.', price: 25 },
    { name: 'Azithromycin 500mg', category: 'Medicines', subCategory: 'Allopathic', description: 'Antibiotic for bacterial infections. Pack of 3 tablets.', price: 85 },
    { name: 'Cetirizine 10mg', category: 'Medicines', subCategory: 'Allopathic', description: 'Antihistamine for allergies. Pack of 10 tablets.', price: 30 },
    { name: 'Omeprazole 20mg', category: 'Medicines', subCategory: 'Allopathic', description: 'Acid reflux and heartburn relief. Pack of 10 capsules.', price: 45 },
    { name: 'Metformin 500mg', category: 'Medicines', subCategory: 'Allopathic', description: 'Diabetes management tablet. Pack of 20 tablets.', price: 55 },

    // Ayurvedic
    { name: 'Chyawanprash 500g', category: 'Medicines', subCategory: 'Ayurvedic', description: 'Immunity booster with natural herbs and amla.', price: 280 },
    { name: 'Ashwagandha Capsules', category: 'Medicines', subCategory: 'Ayurvedic', description: 'Stress relief and energy booster. 60 capsules.', price: 220 },
    { name: 'Triphala Churna 100g', category: 'Medicines', subCategory: 'Ayurvedic', description: 'Digestive health and detox powder.', price: 95 },
    { name: 'Tulsi Drops 20ml', category: 'Medicines', subCategory: 'Ayurvedic', description: 'Immunity and respiratory support.', price: 125 },

    // Homeopathy
    { name: 'Arnica Montana 30C', category: 'Medicines', subCategory: 'Homeopathy', description: 'Pain and bruise relief. 25g pills.', price: 75 },
    { name: 'Nux Vomica 30C', category: 'Medicines', subCategory: 'Homeopathy', description: 'Digestive and stomach issues. 25g pills.', price: 70 },

    // Vitamins & Nutrition
    { name: 'Vitamin D3 60000 IU', category: 'Medicines', subCategory: 'Vitamins & Nutrition', description: 'Weekly vitamin D supplement. Pack of 8 soft gels.', price: 180 },
    { name: 'Multivitamin Tablets', category: 'Medicines', subCategory: 'Vitamins & Nutrition', description: 'Complete daily nutrition. 30 tablets.', price: 250 },
    { name: 'Calcium + Vitamin D', category: 'Medicines', subCategory: 'Vitamins & Nutrition', description: 'Bone health supplement. 30 tablets.', price: 195 },
    { name: 'Omega-3 Fish Oil', category: 'Medicines', subCategory: 'Vitamins & Nutrition', description: 'Heart and brain health. 60 softgels.', price: 350 },

    // Cosmetic
    { name: 'Sunscreen SPF 50', category: 'Medicines', subCategory: 'Cosmetic', description: 'Sun protection lotion 100ml.', price: 320 },
    { name: 'Moisturizing Cream 100g', category: 'Medicines', subCategory: 'Cosmetic', description: 'Daily skin hydration cream.', price: 180 },

    // Women Care
    { name: 'Iron + Folic Acid', category: 'Medicines', subCategory: 'Women Care', description: 'Anemia prevention tablets. 30 tablets.', price: 85 },
    { name: 'Evening Primrose Oil', category: 'Medicines', subCategory: 'Women Care', description: 'Hormonal balance support. 60 capsules.', price: 420 },

    // Baby Care
    { name: 'Baby Lotion 200ml', category: 'Medicines', subCategory: 'Baby Care', description: 'Gentle moisturizing lotion for babies.', price: 180 },
    { name: 'Gripe Water 150ml', category: 'Medicines', subCategory: 'Baby Care', description: 'Colic and gas relief for infants.', price: 95 },
    { name: 'Baby Diapers Pack', category: 'Medicines', subCategory: 'Baby Care', description: 'Soft diapers medium size. Pack of 30.', price: 450 },

    // Surgical
    { name: 'Surgical Mask 50pcs', category: 'Medicines', subCategory: 'Surgical', description: '3-ply disposable masks for protection.', price: 150 },
    { name: 'Digital Thermometer', category: 'Medicines', subCategory: 'Surgical', description: 'Quick and accurate temperature reading.', price: 220 },
    { name: 'Blood Pressure Monitor', category: 'Medicines', subCategory: 'Surgical', description: 'Digital BP monitor with memory function.', price: 1500 },
    { name: 'First Aid Kit', category: 'Medicines', subCategory: 'Surgical', description: 'Complete emergency first aid supplies.', price: 450 },

    // Pet Care
    { name: 'Pet Deworming Tablet', category: 'Medicines', subCategory: 'Pet Care', description: 'Deworming for dogs and cats.', price: 120 },
    { name: 'Pet Shampoo 200ml', category: 'Medicines', subCategory: 'Pet Care', description: 'Anti-tick and flea shampoo.', price: 280 }
];

// Sample Offers Data
const offers = [
    { title: '20% Off on Vitamins', description: 'Get 20% discount on all vitamin supplements this month!', discount: 20, validTill: new Date('2026-03-31') },
    { title: 'Buy 2 Get 1 Free', description: 'On selected Ayurvedic products. Limited time offer!', discount: 33, validTill: new Date('2026-02-28') },
    { title: 'Free Delivery Above ₹500', description: 'Order medicines worth ₹500 or more and get free home delivery in Nanded.', discount: 0, validTill: new Date('2026-12-31') },
    { title: '15% Off First Order', description: 'New customers get 15% discount on their first WhatsApp order!', discount: 15, validTill: new Date('2026-06-30') },
    { title: 'Senior Citizen Discount', description: '10% extra discount for senior citizens on all medicines.', discount: 10, validTill: new Date('2026-12-31') }
];

// Sample Doctors Data
const doctors = [
    { name: 'Dr. Ramesh Patil', specialty: 'General Physician', qualification: 'MBBS, MD', experience: 15, consultationFee: 300, available: true },
    { name: 'Dr. Sunita Sharma', specialty: 'Gynecologist', qualification: 'MBBS, MS (OBG)', experience: 12, consultationFee: 500, available: true },
    { name: 'Dr. Anil Kumar', specialty: 'Pediatrician', qualification: 'MBBS, DCH', experience: 10, consultationFee: 350, available: true },
    { name: 'Dr. Priya Deshmukh', specialty: 'Dermatologist', qualification: 'MBBS, DVD', experience: 8, consultationFee: 400, available: true },
    { name: 'Dr. Vikram Jadhav', specialty: 'Orthopedic', qualification: 'MBBS, MS (Ortho)', experience: 14, consultationFee: 450, available: true },
    { name: 'Dr. Meera Kulkarni', specialty: 'Ayurveda', qualification: 'BAMS, MD (Ayu)', experience: 11, consultationFee: 250, available: true }
];

// Sample Lab Tests Data
const labTests = [
    { name: 'Complete Blood Count (CBC)', description: 'Measures red blood cells, white blood cells, hemoglobin, and platelets.', price: 350, category: 'Blood Tests', turnaroundTime: '6 hours' },
    { name: 'Blood Sugar Fasting', description: 'Measures blood glucose levels after overnight fasting.', price: 80, category: 'Blood Tests', turnaroundTime: '4 hours' },
    { name: 'Lipid Profile', description: 'Cholesterol, triglycerides, HDL, LDL levels.', price: 450, category: 'Blood Tests', turnaroundTime: '12 hours' },
    { name: 'Thyroid Profile (T3, T4, TSH)', description: 'Complete thyroid function assessment.', price: 550, category: 'Blood Tests', turnaroundTime: '24 hours' },
    { name: 'Liver Function Test (LFT)', description: 'Assesses liver health including enzymes and bilirubin.', price: 500, category: 'Blood Tests', turnaroundTime: '12 hours' },
    { name: 'Kidney Function Test (KFT)', description: 'Urea, creatinine, and electrolyte levels.', price: 480, category: 'Blood Tests', turnaroundTime: '12 hours' },
    { name: 'Urine Routine', description: 'Complete urine analysis including microscopy.', price: 120, category: 'Urine Tests', turnaroundTime: '4 hours' },
    { name: 'HbA1c', description: 'Average blood sugar over 3 months for diabetes monitoring.', price: 400, category: 'Blood Tests', turnaroundTime: '24 hours' },
    { name: 'Vitamin D Test', description: 'Measures Vitamin D levels in blood.', price: 800, category: 'Blood Tests', turnaroundTime: '48 hours' },
    { name: 'Vitamin B12 Test', description: 'Measures Vitamin B12 levels in blood.', price: 650, category: 'Blood Tests', turnaroundTime: '48 hours' },
    { name: 'Full Body Health Checkup', description: 'Comprehensive package including CBC, sugar, lipid, liver, kidney, thyroid tests.', price: 1999, category: 'Health Packages', turnaroundTime: '48 hours' },
    { name: 'Basic Health Package', description: 'CBC, blood sugar, urine routine and lipid profile.', price: 799, category: 'Health Packages', turnaroundTime: '24 hours' }
];

const seedData = async () => {
    await connectDB();

    try {
        // Clear existing data
        await Product.deleteMany({});
        await Offer.deleteMany({});
        await Doctor.deleteMany({});
        await LabTest.deleteMany({});

        console.log('Cleared existing data');

        // Insert new data
        await Product.insertMany(products);
        console.log(`Inserted ${products.length} products`);

        await Offer.insertMany(offers);
        console.log(`Inserted ${offers.length} offers`);

        await Doctor.insertMany(doctors);
        console.log(`Inserted ${doctors.length} doctors`);

        await LabTest.insertMany(labTests);
        console.log(`Inserted ${labTests.length} lab tests`);

        console.log('Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Seeding error:', error.message);
        process.exit(1);
    }
};

seedData();

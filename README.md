# SHOBHA MEDICAL STORES

A full-stack e-commerce medical store website with WhatsApp-based ordering system.

## 🏥 Features

- **No Login Required** - Orders placed directly via WhatsApp
- **Location Detection** - Auto-detect user location using free Nominatim API
- **Mobile-First Design** - Responsive UI with medical green theme
- **7 Pages** - Home, Medicines, Offers, Doctors, Lab Tests, About, Contact
- **SEO Optimized** - Schema markup for medical store
- **Floating Buttons** - WhatsApp and Call buttons always visible

## 📁 Project Structure

```
118 medical/
├── backend/
│   ├── config/db.js         # MongoDB connection
│   ├── models/               # Mongoose models
│   │   ├── Product.js
│   │   ├── Order.js
│   │   ├── Offer.js
│   │   ├── Doctor.js
│   │   └── LabTest.js
│   ├── routes/               # Express routes
│   │   ├── products.js
│   │   ├── orders.js
│   │   ├── offers.js
│   │   ├── doctors.js
│   │   └── labtests.js
│   ├── seed/seedData.js      # Sample data
│   ├── server.js             # Express app
│   ├── package.json
│   └── .env
├── frontend/
│   ├── css/style.css         # Complete CSS design system
│   ├── js/
│   │   ├── main.js           # Core functionality
│   │   ├── location.js       # Geolocation module
│   │   └── whatsapp.js       # WhatsApp integration
│   ├── index.html            # Home page
│   ├── medicines.html        # Products with filters
│   ├── offers.html           # Promotional offers
│   ├── doctors.html          # Doctor consultations
│   ├── labtests.html         # Lab test bookings
│   ├── about.html            # About with Google Maps
│   └── contact.html          # Contact form
└── README.md
```

## 🚀 Quick Start

### Frontend Only (No Backend)
Simply open `frontend/index.html` in your browser. The site works with static fallback data.

### Full Stack Setup

#### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

#### 2. Configure MongoDB
Edit `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/shobha_medical
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/shobha_medical
```

#### 3. Start MongoDB (if using local)
```bash
mongod
```

#### 4. Seed Database (Optional)
```bash
npm run seed
```

#### 5. Start Backend Server
```bash
npm start
```
Backend runs at: http://localhost:5000

#### 6. Open Frontend
Open `frontend/index.html` in browser or use Live Server extension.

## 📱 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products?subCategory=Ayurvedic` | Filter products |
| GET | `/api/offers` | Get active offers |
| GET | `/api/doctors` | Get available doctors |
| GET | `/api/labtests` | Get lab tests |
| POST | `/api/orders` | Save WhatsApp order |
| GET | `/api/store-info` | Get store details |

## 🌐 Deployment

### Frontend (Netlify/Vercel)
1. Upload `frontend/` folder
2. No build step required

### Backend (Render/Railway)
1. Connect GitHub repo
2. Set environment variables
3. Deploy `backend/` folder

### Database (MongoDB Atlas)
1. Create free cluster
2. Get connection string
3. Update `.env` with Atlas URI

## 📞 Store Contact

- **Phone/WhatsApp**: 9028670610
- **Email**: shobhamedicalstores01@gmail.com
- **Address**: ND41, SAMBHAJI CHOWK, OPPOSITE VATSALYA HOSPITAL, CIDCO NANDED 431603

## 📄 License

© 2026 SHOBHA MEDICAL STORES. All rights reserved.

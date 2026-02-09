/**
 * SHOBHA MEDICAL STORES - Main JavaScript Module
 */

// API Configuration
const API_URL = 'http://localhost:5000/api';
window.API_URL = API_URL;

// Static data (fallback when API is not available)
const STATIC_DATA = {
  categories: [
    { id: 'medicines', name: 'Medicines', icon: '💊', link: 'medicines.html' },
    { id: 'offers', name: 'Offers', icon: '🎁', link: 'offers.html' },
    { id: 'doctors', name: 'Consult Doctors', icon: '👨‍⚕️', link: 'doctors.html' },
    { id: 'labtests', name: 'Lab Tests', icon: '🔬', link: 'labtests.html' }
  ],
  subCategories: [
    { id: 'allopathic', name: 'Allopathic', icon: '💉' },
    { id: 'ayurvedic', name: 'Ayurvedic', icon: '🌿' },
    { id: 'homeopathy', name: 'Homeopathy', icon: '🧪' },
    { id: 'vitamins', name: 'Vitamins & Nutrition', icon: '💪' },
    { id: 'cosmetic', name: 'Cosmetic', icon: '✨' },
    { id: 'womencare', name: 'Women Care', icon: '👩' },
    { id: 'babycare', name: 'Baby Care', icon: '👶' },
    { id: 'surgical', name: 'Surgical', icon: '🏥' },
    { id: 'petcare', name: 'Pet Care', icon: '🐾' }
  ],
  products: [
    { name: 'Paracetamol 500mg', category: 'Medicines', subCategory: 'Allopathic', description: 'Pain relief and fever reducer. Pack of 10 tablets.', price: 25 },
    { name: 'Chyawanprash 500g', category: 'Medicines', subCategory: 'Ayurvedic', description: 'Immunity booster with natural herbs.', price: 280 },
    { name: 'Vitamin D3 60000 IU', category: 'Medicines', subCategory: 'Vitamins & Nutrition', description: 'Weekly vitamin D supplement.', price: 180 },
    { name: 'Digital Thermometer', category: 'Medicines', subCategory: 'Surgical', description: 'Quick and accurate temperature reading.', price: 220 },
    { name: 'Baby Lotion 200ml', category: 'Medicines', subCategory: 'Baby Care', description: 'Gentle moisturizing lotion for babies.', price: 180 },
    { name: 'Sunscreen SPF 50', category: 'Medicines', subCategory: 'Cosmetic', description: 'Sun protection lotion 100ml.', price: 320 }
  ],
  offers: [
    { title: '20% Off on Vitamins', description: 'Get 20% discount on all vitamin supplements!', discount: 20, validTill: '2026-03-31' },
    { title: 'Free Delivery Above ₹500', description: 'Order medicines worth ₹500 or more for free delivery.', discount: 0, validTill: '2026-12-31' },
    { title: '15% Off First Order', description: 'New customers get 15% discount!', discount: 15, validTill: '2026-06-30' }
  ],
  doctors: [
    { name: 'Dr. Ramesh Patil', specialty: 'General Physician', qualification: 'MBBS, MD', experience: 15, consultationFee: 300 },
    { name: 'Dr. Sunita Sharma', specialty: 'Gynecologist', qualification: 'MBBS, MS', experience: 12, consultationFee: 500 },
    { name: 'Dr. Anil Kumar', specialty: 'Pediatrician', qualification: 'MBBS, DCH', experience: 10, consultationFee: 350 }
  ],
  labTests: [
    { name: 'Complete Blood Count (CBC)', description: 'Measures red, white blood cells.', price: 350, category: 'Blood Tests', turnaroundTime: '6 hours' },
    { name: 'Blood Sugar Fasting', description: 'Blood glucose after fasting.', price: 80, category: 'Blood Tests', turnaroundTime: '4 hours' },
    { name: 'Thyroid Profile', description: 'T3, T4, TSH assessment.', price: 550, category: 'Blood Tests', turnaroundTime: '24 hours' }
  ]
};

// App Module
const App = {
  async init() {
    this.initHeader();
    this.initScrollReveal();
    await LocationService.init();
    this.hideLoader();
  },

  initHeader() {
    const header = document.querySelector('.header');
    const menuToggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-list');

    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header?.classList.add('scrolled');
      } else {
        header?.classList.remove('scrolled');
      }
    });

    menuToggle?.addEventListener('click', () => {
      navList?.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => navList?.classList.remove('active'));
    });
  },

  initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });
    revealElements.forEach(el => observer.observe(el));
  },

  hideLoader() {
    const loader = document.querySelector('.page-loader');
    setTimeout(() => loader?.classList.add('hidden'), 500);
  }
};

// API Service
const ApiService = {
  async get(endpoint) {
    try {
      const response = await fetch(`${API_URL}${endpoint}`);
      if (!response.ok) throw new Error('API Error');
      return await response.json();
    } catch (error) {
      console.log('Using static data (API unavailable)');
      return null;
    }
  }
};

// Render Functions
const Renderer = {
  categories(container, data) {
    const items = data || STATIC_DATA.categories;
    container.innerHTML = items.map(cat => `
      <a href="${cat.link || '#'}" class="category-card">
        <div class="category-icon">${cat.icon}</div>
        <h3 class="category-name">${cat.name}</h3>
      </a>
    `).join('');
  },

  products(container, data, filter = null) {
    let items = data || STATIC_DATA.products;
    if (filter) items = items.filter(p => p.subCategory === filter || p.category === filter);
    if (items.length === 0) {
      container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🔍</div><h3 class="empty-state-title">No products found</h3></div>';
      return;
    }
    container.innerHTML = items.map(p => `
      <div class="product-card">
        <div class="product-image">💊</div>
        <div class="product-content">
          <span class="product-category">${p.subCategory || p.category}</span>
          <h3 class="product-name">${p.name}</h3>
          <p class="product-description">${p.description}</p>
          <div class="product-price">₹${p.price}</div>
          <div class="product-buttons">
            <button class="btn btn-cart btn-sm" onclick="Cart.addItem({name:'${p.name.replace(/'/g, "\\'")}',price:${p.price},category:'${p.subCategory || p.category}'})">
              🛒 Add to Cart
            </button>
            <button class="btn btn-whatsapp btn-sm" onclick="WhatsAppService.orderProduct('${p.name.replace(/'/g, "\\'")}')">
              📱 WhatsApp
            </button>
          </div>
        </div>
      </div>
    `).join('');
  },

  offers(container, data) {
    const items = data || STATIC_DATA.offers;
    container.innerHTML = items.map(o => `
      <div class="offer-card">
        ${o.discount > 0 ? `<div class="offer-discount">${o.discount}% OFF</div>` : ''}
        <h3 class="offer-title">${o.title}</h3>
        <p class="offer-description">${o.description}</p>
        <p class="offer-validity">Valid till: ${new Date(o.validTill).toLocaleDateString()}</p>
      </div>
    `).join('');
  },

  doctors(container, data) {
    const items = data || STATIC_DATA.doctors;
    container.innerHTML = items.map(d => `
      <div class="doctor-card">
        <div class="doctor-avatar">👨‍⚕️</div>
        <h3 class="doctor-name">${d.name}</h3>
        <p class="doctor-specialty">${d.specialty}</p>
        <p class="doctor-info">${d.qualification} • ${d.experience} years exp.</p>
        <p class="doctor-fee">Consultation: ₹${d.consultationFee}</p>
        <button class="btn btn-whatsapp" onclick="WhatsAppService.bookDoctor('${d.name.replace(/'/g, "\\'")}', '${d.specialty}')">
          📱 Book Consultation
        </button>
      </div>
    `).join('');
  },

  labTests(container, data) {
    const items = data || STATIC_DATA.labTests;
    container.innerHTML = items.map(t => `
      <div class="labtest-card">
        <div class="labtest-icon">🔬</div>
        <div class="labtest-content">
          <h3 class="labtest-name">${t.name}</h3>
          <p class="labtest-description">${t.description}</p>
          <div class="labtest-meta">
            <span class="labtest-price">₹${t.price}</span>
            <span class="labtest-time">⏱ ${t.turnaroundTime}</span>
          </div>
        </div>
        <button class="btn btn-whatsapp btn-sm" onclick="WhatsAppService.bookLabTest('${t.name.replace(/'/g, "\\'")}', ${t.price})">📱 Book</button>
      </div>
    `).join('');
  },

  subCategoryPills(container, activeFilter = null) {
    const items = STATIC_DATA.subCategories;
    container.innerHTML = `
      <button class="subcategory-pill ${!activeFilter ? 'active' : ''}" onclick="filterProducts(null)">All</button>
      ${items.map(s => `
        <button class="subcategory-pill ${activeFilter === s.name ? 'active' : ''}" onclick="filterProducts('${s.name}')">${s.icon} ${s.name}</button>
      `).join('')}
    `;
  }
};

// Expose for HTML pages
window.App = App;
window.ApiService = ApiService;
window.Renderer = Renderer;
window.STATIC_DATA = STATIC_DATA;

// Init on DOM ready
document.addEventListener('DOMContentLoaded', () => App.init());

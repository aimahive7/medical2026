/**
 * SHOBHA MEDICAL STORES - Shopping Cart Module
 */

const Cart = {
    items: [],

    init() {
        const saved = localStorage.getItem('shobha_cart');
        if (saved) this.items = JSON.parse(saved);
        this.updateUI();
    },

    save() {
        localStorage.setItem('shobha_cart', JSON.stringify(this.items));
    },

    addItem(product) {
        const existing = this.items.find(i => i.name === product.name);
        if (existing) {
            existing.quantity++;
        } else {
            this.items.push({ ...product, quantity: 1 });
        }
        this.save();
        this.updateUI();
        this.showNotification(`${product.name} added to cart!`);
    },

    removeItem(name) {
        this.items = this.items.filter(i => i.name !== name);
        this.save();
        this.updateUI();
    },

    updateQuantity(name, delta) {
        const item = this.items.find(i => i.name === name);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) this.removeItem(name);
            else { this.save(); this.updateUI(); }
        }
    },

    getTotal() {
        return this.items.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    },

    getItemCount() {
        return this.items.reduce((sum, i) => sum + i.quantity, 0);
    },

    clear() {
        this.items = [];
        this.save();
        this.updateUI();
    },

    updateUI() {
        // Update cart badge
        const badges = document.querySelectorAll('.cart-badge');
        const count = this.getItemCount();
        badges.forEach(b => {
            b.textContent = count;
            b.style.display = count > 0 ? 'flex' : 'none';
        });

        // Update cart sidebar if open
        const cartItems = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');
        if (cartItems) {
            if (this.items.length === 0) {
                cartItems.innerHTML = '<p style="text-align:center;color:var(--text-light);padding:2rem;">Your cart is empty</p>';
            } else {
                cartItems.innerHTML = this.items.map(item => `
          <div class="cart-item">
            <div class="cart-item-info">
              <h4>${item.name}</h4>
              <p class="cart-item-price">₹${item.price} × ${item.quantity} = <strong>₹${item.price * item.quantity}</strong></p>
            </div>
            <div class="cart-item-actions">
              <button onclick="Cart.updateQuantity('${item.name.replace(/'/g, "\\'")}', -1)">−</button>
              <span>${item.quantity}</span>
              <button onclick="Cart.updateQuantity('${item.name.replace(/'/g, "\\'")}', 1)">+</button>
              <button class="remove-btn" onclick="Cart.removeItem('${item.name.replace(/'/g, "\\'")}')">🗑</button>
            </div>
          </div>
        `).join('');
            }
        }
        if (cartTotal) {
            cartTotal.innerHTML = `<strong>Total: ₹${this.getTotal()}</strong>`;
        }
    },

    showNotification(msg) {
        let notif = document.getElementById('cart-notification');
        if (!notif) {
            notif = document.createElement('div');
            notif.id = 'cart-notification';
            notif.className = 'cart-notification';
            document.body.appendChild(notif);
        }
        notif.textContent = msg;
        notif.classList.add('show');
        setTimeout(() => notif.classList.remove('show'), 2000);
    },

    toggleSidebar() {
        let sidebar = document.getElementById('cart-sidebar');
        if (!sidebar) {
            sidebar = document.createElement('div');
            sidebar.id = 'cart-sidebar';
            sidebar.className = 'cart-sidebar';
            sidebar.innerHTML = `
        <div class="cart-header">
          <h3>🛒 Your Cart</h3>
          <button onclick="Cart.toggleSidebar()" class="cart-close">✕</button>
        </div>
        <div id="cart-items" class="cart-items"></div>
        <div class="cart-footer">
          <div id="cart-total" class="cart-total"></div>
          <button class="btn btn-whatsapp" onclick="Cart.checkout()" style="width:100%;margin-top:1rem;">
            📱 Order on WhatsApp
          </button>
        </div>
      `;
            document.body.appendChild(sidebar);

            // Add overlay
            const overlay = document.createElement('div');
            overlay.id = 'cart-overlay';
            overlay.className = 'cart-overlay';
            overlay.onclick = () => Cart.toggleSidebar();
            document.body.appendChild(overlay);
        }
        sidebar.classList.toggle('open');
        document.getElementById('cart-overlay').classList.toggle('open');
        this.updateUI();
    },

    checkout() {
        if (this.items.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        const patientName = WhatsAppService.promptPatientName();
        if (!patientName) return;

        const location = LocationService?.getLocationText() || 'Nanded, Maharashtra';
        const itemsList = this.items.map(i => `• ${i.name} (Qty: ${i.quantity}) - ₹${i.price * i.quantity}`).join('\n');

        const message = `Hello SHOBHA MEDICAL STORES,

Patient Name: ${patientName}
Location: ${location}

ORDER DETAILS:
${itemsList}

TOTAL: ₹${this.getTotal()}

Please confirm availability.`;

        window.open(`https://wa.me/919028670610?text=${encodeURIComponent(message)}`, '_blank');
    }
};

window.Cart = Cart;
document.addEventListener('DOMContentLoaded', () => Cart.init());

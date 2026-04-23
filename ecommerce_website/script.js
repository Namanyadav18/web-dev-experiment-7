/*
    Project : E-Commerce Website
    Name    : Naman
    Date    : 2026-04-23
*/

// ── Product Data ──────────────────────────────────────────────────────────────
const products = [
    { id: 1, name: 'Wireless Headphones', price: 1999, emoji: '🎧', desc: 'Premium sound quality with noise cancellation and 30hr battery life.' },
    { id: 2, name: 'Smart Watch',         price: 3499, emoji: '⌚', desc: 'Track fitness, notifications, and more. Water resistant up to 50m.' },
    { id: 3, name: 'Mechanical Keyboard', price: 2799, emoji: '⌨️', desc: 'RGB backlit keys with tactile switches for a satisfying typing experience.' },
    { id: 4, name: 'USB-C Hub',           price: 999,  emoji: '🔌', desc: '7-in-1 hub with HDMI, USB 3.0, SD card reader and fast charging.' },
    { id: 5, name: 'Laptop Stand',        price: 799,  emoji: '💻', desc: 'Ergonomic aluminium stand, adjustable height, keeps laptop cool.' },
    { id: 6, name: 'Webcam HD 1080p',     price: 1599, emoji: '📷', desc: 'Crystal clear video calls with built-in mic and auto light correction.' },
];

// ── Cart State ────────────────────────────────────────────────────────────────
let cart = []; // Array of { id, name, price, emoji, qty }

// ── Render Products on Page Load ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});

function renderProducts() {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = products.map(p => `
        <div class="product-card">
            <div class="product-emoji">${p.emoji}</div>
            <div class="product-name">${p.name}</div>
            <div class="product-desc">${p.desc}</div>
            <div class="product-price">₹${p.price.toLocaleString()}</div>
            <button class="btn-add" onclick="addToCart(${p.id})">🛒 Add to Cart</button>
        </div>
    `).join('');
}

// ── Add Product to Cart ───────────────────────────────────────────────────────
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    renderCart();
    updateCartCount();

    // Open cart on add
    openCart();
}

// ── Remove Product from Cart ──────────────────────────────────────────────────
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    renderCart();
    updateCartCount();
}

// ── Update Quantity ───────────────────────────────────────────────────────────
function updateQty(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.qty += change;
    if (item.qty <= 0) removeFromCart(productId);
    else { renderCart(); updateCartCount(); }
}

// ── Render Cart Items ─────────────────────────────────────────────────────────
function renderCart() {
    const container = document.getElementById('cart-items');
    const footer    = document.getElementById('cart-footer');

    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-cart">Your cart is empty!</p>';
        footer.style.display = 'none';
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span style="font-size:1.4rem">${item.emoji}</span>
            <span class="cart-item-name">${item.name}</span>
            <div class="qty-controls">
                <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
                <span class="qty-display">${item.qty}</span>
                <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
            </div>
            <span class="item-price">₹${(item.price * item.qty).toLocaleString()}</span>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑️</button>
        </div>
    `).join('');

    // Update total
    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    document.getElementById('cart-total').textContent = `₹${total.toLocaleString()}`;
    footer.style.display = 'block';
}

// ── Update Cart Count Badge ───────────────────────────────────────────────────
function updateCartCount() {
    const count = cart.reduce((sum, i) => sum + i.qty, 0);
    document.getElementById('cart-count').textContent = count;
}

// ── Toggle Cart Sidebar ───────────────────────────────────────────────────────
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('open');
    document.getElementById('cart-overlay').classList.toggle('open');
}

function openCart() {
    document.getElementById('cart-sidebar').classList.add('open');
    document.getElementById('cart-overlay').classList.add('open');
}

// ── Show Checkout Modal ───────────────────────────────────────────────────────
function showCheckout() {
    // Build summary
    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const rows  = cart.map(i => `
        <div class="checkout-item-row">
            <span>${i.emoji} ${i.name} × ${i.qty}</span>
            <span>₹${(i.price * i.qty).toLocaleString()}</span>
        </div>
    `).join('');

    document.getElementById('checkout-summary').innerHTML = `
        ${rows}
        <div class="checkout-total-row">
            <span>Total</span>
            <span>₹${total.toLocaleString()}</span>
        </div>
    `;

    document.getElementById('modal-overlay').classList.add('open');
    toggleCart(); // Close cart sidebar
}

function closeCheckout() {
    document.getElementById('modal-overlay').classList.remove('open');
}

// ── Place Order ───────────────────────────────────────────────────────────────
function placeOrder() {
    const name    = document.getElementById('checkout-name').value.trim();
    const address = document.getElementById('checkout-address').value.trim();

    if (!name || !address) {
        alert('Please enter your name and address!');
        return;
    }

    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    // Show confirmation
    document.getElementById('confirm-message').textContent =
        `Thank you, ${name}! Your order of ₹${total.toLocaleString()} will be delivered to "${address}".`;

    closeCheckout();
    document.getElementById('confirm-overlay').classList.add('open');

    // Clear cart
    cart = [];
    renderCart();
    updateCartCount();
}

function closeConfirm() {
    document.getElementById('confirm-overlay').classList.remove('open');
    document.getElementById('checkout-name').value = '';
    document.getElementById('checkout-address').value = '';
}

const api = {
    getProducts: async () => {
        try {
            const res = await fetch('/api/products');
            if (!res.ok) throw new Error('Server error');
            return await res.json();
        } catch (e) {
            console.error(e);
            return [];
        }
    },
    addProduct: async (productData) => {
        try {
            const res = await fetch('/api/add-product', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(productData)
            });
            if (!res.ok) throw new Error('Failed to add product');
            return await res.json();
        } catch (e) {
            alert('Error connecting to server. Make sure "node main.js" is running!');
            console.error(e);
            return { success: false, message: 'Connection Error' };
        }
    },
    login: async (email, password) => {
        try {
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            return await res.json();
        } catch (e) {
            alert('Error connecting to server. Make sure "node main.js" is running!');
            return { success: false, message: 'Connection Error' };
        }
    },
    signup: async (name, email, password) => {
        try {
            const res = await fetch('/api/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });
            return await res.json();
        } catch (e) {
            alert('Error connecting to server. Make sure "node main.js" is running!');
            return { success: false, message: 'Connection Error' };
        }
    }
};

// Check if running on file protocol
if (window.location.protocol === 'file:') {
    alert('Warning: You are opening this file directly. Please run "node main.js" in the terminal and open "http://localhost:3000" in your browser functionality to work.');
}

// State Management (Basic)
const state = {
    user: null
};

// Safely parse user from localstorage
try {
    state.user = JSON.parse(localStorage.getItem('user')) || null;
} catch (e) {
    console.error('Error parsing user data', e);
    localStorage.removeItem('user');
}

// UI Helpers
function updateUserNav() {
    const navLinks = document.getElementById('navLinks');
    if (!navLinks) return;

    if (state.user) {
        // Show different links based on user role
        const sellerLink = state.user.role === 'seller'
            ? '<a href="seller.html"><i class="fas fa-store"></i> My Products</a>'
            : '<a href="seller-upgrade.html"><i class="fas fa-store"></i> Become a Seller</a>';

        navLinks.innerHTML = `
            <a href="orders.html"><i class="fas fa-box"></i> Orders</a>
            ${sellerLink}
            <a href="profile.html"><i class="fas fa-user"></i> ${state.user.name}</a>
            <a href="#" onclick="logout()"><i class="fas fa-sign-out-alt"></i> Logout</a>
            <a href="#"><i class="fas fa-shopping-cart"></i> Cart</a>
        `;
    } else {
        navLinks.innerHTML = `
            <a href="login.html" class="btn-primary">Login</a>
            <a href="seller-upgrade.html">Become a Seller</a>
            <a href="#">Cart</a>
        `;
    }
}

function logout() {
    localStorage.removeItem('user');
    state.user = null;
    window.location.href = '/';
}

function renderProducts(products) {
    const grid = document.getElementById('productGrid');
    if (!grid) return; // Not on home page

    if (products.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 20px; font-size: 1.2rem;">No products found.<br>Make sure the server is running!</p>';
        return;
    }

    grid.innerHTML = products.map(p => `
        <div class="product-card" onclick="window.location.href='product.html?id=${p.id}'" style="cursor: pointer;">
            <div class="product-image" style="background-image: url('${p.image || 'https://placehold.co/200x200/fafafa/333'}');"></div>
            <div class="product-title" title="${p.title}">${p.title}</div>
            <div class="product-desc">${p.description ? p.description.substring(0, 50) + '...' : ''}</div>
            <div class="product-price">₹${p.price}</div>
            <button class="add-btn" onclick="event.stopPropagation(); alert('Added to cart!');">Add to Cart</button>
        </div>
    `).join('');
}

// Init
document.addEventListener('DOMContentLoaded', async () => {
    updateUserNav();

    if (document.getElementById('productGrid')) {
        const products = await api.getProducts();
        renderProducts(products);
    }

    // Start auto-slider
    startAutoSlide();
});

// Hero Carousel/Slider Functionality
let currentSlideIndex = 0;
let autoSlideInterval;

function changeSlide(direction) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    if (!slides.length) return;

    slides[currentSlideIndex].classList.remove('active');
    dots[currentSlideIndex].classList.remove('active');

    currentSlideIndex = (currentSlideIndex + direction + slides.length) % slides.length;

    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');

    // Reset auto-slide timer
    resetAutoSlide();
}

function currentSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    if (!slides.length) return;

    slides[currentSlideIndex].classList.remove('active');
    dots[currentSlideIndex].classList.remove('active');

    currentSlideIndex = index;

    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');

    // Reset auto-slide timer
    resetAutoSlide();
}

function startAutoSlide() {
    autoSlideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000); // Change slide every 5 seconds
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

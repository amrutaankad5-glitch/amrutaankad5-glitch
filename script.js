document.addEventListener('DOMContentLoaded', () => {
    // === In-memory Data Storage (for prototype) ===
    let users = [];
    let products = [];
    let currentUser = null;
    let cart = [];
    let previousPurchases = [];

    // === DOM Element Selectors ===
    const screens = document.querySelectorAll('.screen');
    const loginScreen = document.getElementById('login-screen');
    const productFeedScreen = document.getElementById('product-feed-screen');
    const addProductScreen = document.getElementById('add-product-screen');
    const myListingsScreen = document.getElementById('my-listings-screen');
    const productDetailScreen = document.getElementById('product-detail-screen');
    const userDashboardScreen = document.getElementById('user-dashboard-screen');
    const cartScreen = document.getElementById('cart-screen');
    const previousPurchasesScreen = document.getElementById('previous-purchases-screen');

    const productList = document.getElementById('product-list');
    const addProductForm = document.getElementById('add-product-form');
    const myProductList = document.getElementById('my-product-list');
    const productDetailView = document.getElementById('detail-product');
    const userProfileView = document.getElementById('user-profile');
    const cartList = document.getElementById('cart-list');
    const previousPurchasesList = document.getElementById('previous-purchases-list');

    // === Helper Functions ===
    function showScreen(screenId) {
        screens.forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    function renderProducts(productsToRender) {
        productList.innerHTML = '';
        productsToRender.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.dataset.productId = product.id;
            card.innerHTML = `
                <div class="product-card-image">Image</div>
                <div class="product-card-info">
                    <h3 class="product-card-title">${product.title}</h3>
                    <p class="product-card-price">$${product.price.toFixed(2)}</p>
                </div>
            `;
            productList.appendChild(card);
        });
    }

    function renderMyListings() {
        myProductList.innerHTML = '';
        const userProducts = products.filter(p => p.userId === currentUser.id);
        if (userProducts.length === 0) {
            myProductList.innerHTML = '<p>You have no active listings.</p>';
        }
        userProducts.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.dataset.productId = product.id;
            card.innerHTML = `
                <div class="product-card-image">Image</div>
                <div class="product-card-info">
                    <h3 class="product-card-title">${product.title}</h3>
                    <p class="product-card-price">$${product.price.toFixed(2)}</p>
                    <div class="listing-actions">
                        <button class="edit-btn" data-id="${product.id}">Edit</button>
                        <button class="delete-btn" data-id="${product.id}">Delete</button>
                    </div>
                </div>
            `;
            myProductList.appendChild(card);
        });
    }

    function renderProductDetail(product) {
        productDetailView.innerHTML = `
            <div class="product-card-image" style="height: 300px; font-size: 2em;">Image</div>
            <h2>${product.title}</h2>
            <p><strong>Price:</strong> $${product.price.toFixed(2)}</p>
            <p><strong>Category:</strong> ${product.category}</p>
            <p><strong>Description:</strong> ${product.description}</p>
            <button id="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
        `;
    }

    function renderUserDashboard() {
        userProfileView.innerHTML = `
            <div class="profile-image">Image of user</div>
            <form id="user-profile-form">
                <label for="username">Username:</label>
                <input type="text" id="username" value="${currentUser.username || ''}" required>
                <label for="user-email">Email:</label>
                <input type="email" id="user-email" value="${currentUser.email}" disabled>
                <button type="submit">Update Profile</button>
            </form>
        `;
    }

    function renderCart() {
        cartList.innerHTML = '';
        if (cart.length === 0) {
            cartList.innerHTML = '<p>Your cart is empty.</p>';
        }
        cart.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card cart-item';
            card.innerHTML = `
                <div class="product-card-image">Image</div>
                <div class="product-card-info">
                    <h3 class="product-card-title">${product.title}</h3>
                    <p class="product-card-price">$${product.price.toFixed(2)}</p>
                    <button class="remove-from-cart-btn" data-id="${product.id}">Remove</button>
                </div>
            `;
            cartList.appendChild(card);
        });
    }
    
    function renderPreviousPurchases() {
        previousPurchasesList.innerHTML = '';
        if (previousPurchases.length === 0) {
            previousPurchasesList.innerHTML = '<p>You have not purchased any items yet.</p>';
        }
        previousPurchases.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-card-image">Image</div>
                <div class="product-card-info">
                    <h3 class="product-card-title">${product.title}</h3>
                    <p class="product-card-price">$${product.price.toFixed(2)}</p>
                </div>
            `;
            previousPurchasesList.appendChild(card);
        });
    }

    // === Event Listeners ===

    // Login/Sign Up
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('
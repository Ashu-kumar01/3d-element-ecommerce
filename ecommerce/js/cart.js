// ================================================
// NEXUS - Cart Management
// ================================================

class Cart {
    constructor() {
        this.items = this.loadCart();
        this.wishlist = this.loadWishlist();
        this.init();
    }

    // Load cart from localStorage
    loadCart() {
        const cart = localStorage.getItem('nexus_cart');
        return cart ? JSON.parse(cart) : [];
    }

    // Load wishlist from localStorage
    loadWishlist() {
        const wishlist = localStorage.getItem('nexus_wishlist');
        return wishlist ? JSON.parse(wishlist) : [];
    }

    // Save cart to localStorage
    saveCart() {
        localStorage.setItem('nexus_cart', JSON.stringify(this.items));
        this.updateCartUI();
    }

    // Save wishlist to localStorage
    saveWishlist() {
        localStorage.setItem('nexus_wishlist', JSON.stringify(this.wishlist));
        this.updateWishlistUI();
    }

    // Initialize event listeners
    init() {
        this.updateCartUI();
        this.updateWishlistUI();
    }

    // Add item to cart
    addItem(product, quantity = 1) {
        const existingItem = this.items.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }

        this.saveCart();
        this.showToast('success', 'Added to Cart', `${product.name} has been added to your cart.`);
    }

    // Remove item from cart
    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
    }

    // Update item quantity
    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = quantity;
                this.saveCart();
            }
        }
    }

    // Add item to wishlist
    addToWishlist(product) {
        const exists = this.wishlist.find(item => item.id === product.id);
        
        if (!exists) {
            this.wishlist.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image
            });
            this.saveWishlist();
            this.showToast('success', 'Added to Wishlist', `${product.name} has been added to your wishlist.`);
            return true;
        } else {
            this.showToast('warning', 'Already in Wishlist', `${product.name} is already in your wishlist.`);
            return false;
        }
    }

    // Remove item from wishlist
    removeFromWishlist(productId) {
        this.wishlist = this.wishlist.filter(item => item.id !== productId);
        this.saveWishlist();
    }

    // Check if item is in wishlist
    isInWishlist(productId) {
        return this.wishlist.some(item => item.id === productId);
    }

    // Get cart total
    getCartTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Get cart count
    getCartCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    // Get wishlist count
    getWishlistCount() {
        return this.wishlist.length;
    }

    // Update cart UI
    updateCartUI() {
        const cartCountElements = document.querySelectorAll('.cart-count');
        cartCountElements.forEach(el => {
            el.textContent = this.getCartCount();
        });

        const cartItemsContainer = document.getElementById('cartItems');
        if (cartItemsContainer) {
            this.renderCartItems(cartItemsContainer);
        }

        const cartTotalElement = document.getElementById('cartTotal');
        if (cartTotalElement) {
            cartTotalElement.textContent = `$${this.getCartTotal().toFixed(2)}`;
        }
    }

    // Update wishlist UI
    updateWishlistUI() {
        const wishlistCountElements = document.querySelectorAll('.wishlist-count');
        wishlistCountElements.forEach(el => {
            el.textContent = this.getWishlistCount();
        });

        const wishlistItemsContainer = document.getElementById('wishlistItems');
        if (wishlistItemsContainer) {
            this.renderWishlistItems(wishlistItemsContainer);
        }
    }

    // Render cart items
    renderCartItems(container) {
        if (this.items.length === 0) {
            container.innerHTML = `
                <div class="cart-empty">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <path d="M16 10a4 4 0 0 1-8 0"></path>
                    </svg>
                    <p>Your cart is empty</p>
                </div>
            `;
            return;
        }

        container.innerHTML = this.items.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn minus" data-id="${item.id}">-</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" data-id="${item.id}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
            </div>
        `).join('');

        container.querySelectorAll('.quantity-btn.minus').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                const item = this.items.find(i => i.id === id);
                if (item) this.updateQuantity(id, item.quantity - 1);
            });
        });

        container.querySelectorAll('.quantity-btn.plus').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                const item = this.items.find(i => i.id === id);
                if (item) this.updateQuantity(id, item.quantity + 1);
            });
        });

        container.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.dataset.id);
                this.removeItem(id);
                this.showToast('success', 'Removed from Cart', 'Item has been removed from your cart.');
            });
        });
    }

    // Render wishlist items
    renderWishlistItems(container) {
        if (this.wishlist.length === 0) {
            container.innerHTML = `
                <div class="cart-empty">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                    <p>Your wishlist is empty</p>
                </div>
            `;
            return;
        }

        container.innerHTML = this.wishlist.map(item => `
            <div class="wishlist-item" data-id="${item.id}">
                <div class="wishlist-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="wishlist-item-details">
                    <h4 class="wishlist-item-title">${item.name}</h4>
                    <p class="wishlist-item-price">$${item.price.toFixed(2)}</p>
                    <div class="wishlist-item-actions">
                        <button class="add-to-cart-btn" data-id="${item.id}">Add to Cart</button>
                        <button class="remove-wishlist-btn" data-id="${item.id}">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                const item = this.wishlist.find(i => i.id === id);
                if (item) {
                    const product = products.find(p => p.id === id);
                    if (product) {
                        this.addToCart(product);
                        this.removeFromWishlist(id);
                    }
                }
            });
        });

        container.querySelectorAll('.remove-wishlist-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.dataset.id);
                this.removeFromWishlist(id);
                this.showToast('success', 'Removed from Wishlist', 'Item has been removed from your wishlist.');
            });
        });
    }

    // Add to cart
    addToCart(product) {
        this.addItem(product, 1);
    }

    // Show toast notification
    showToast(type, title, message) {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const icons = {
            success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>',
            error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
            warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
            info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>'
        };

        toast.innerHTML = `
            <div class="toast-icon ${type}">${icons[type]}</div>
            <div class="toast-content">
                <h4 class="toast-title">${title}</h4>
                <p class="toast-message">${message}</p>
            </div>
            <button class="toast-close">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        `;

        container.appendChild(toast);

        toast.querySelector('.toast-close').addEventListener('click', () => {
            this.removeToast(toast);
        });

        setTimeout(() => {
            this.removeToast(toast);
        }, 5000);
    }

    // Remove toast
    removeToast(toast) {
        toast.classList.add('removing');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }

    // Clear cart
    clearCart() {
        this.items = [];
        this.saveCart();
    }

    // Apply coupon
    applyCoupon(code) {
        const coupons = {
            'NEXUS10': 0.10,
            'NEXUS20': 0.20,
            'WELCOME15': 0.15
        };

        const discount = coupons[code.toUpperCase()];
        
        if (discount) {
            const total = this.getCartTotal();
            const discountAmount = total * discount;
            return { valid: true, code: code.toUpperCase(), discount: discount, amount: discountAmount };
        }

        return { valid: false, code: code, discount: 0, amount: 0 };
    }
}

// Initialize cart
const cart = new Cart();
window.cart = cart;

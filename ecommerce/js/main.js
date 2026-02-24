// ================================================
// NEXUS - Main JavaScript
// ================================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize preloader
    initPreloader();
    
    // Initialize all components
    initNavigation();
    initCartDrawer();
    initWishlistDrawer();
    initSearch();
    initThemeToggle();
    initHamburger();
    initProductCarousel();
    initShowcase();
    initNewsletter();
    initModal();
    initPageTransition();
    
    // Initialize products rendering
    if (document.getElementById('productCarousel')) {
        renderProducts();
    }
});

// ================================================
// PRELOADER
// ================================================

function initPreloader() {
    const preloader = document.querySelector('.preloader');
    if (!preloader) return;

    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 1500);
    });
}

// ================================================
// NAVIGATION
// ================================================

function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// ================================================
// CART DRAWER
// ================================================

function initCartDrawer() {
    const cartBtn = document.getElementById('cartBtn');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartClose = document.getElementById('cartClose');
    const cartOverlay = document.querySelector('.cart-overlay');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (!cartBtn || !cartDrawer) return;

    cartBtn.addEventListener('click', () => {
        cartDrawer.classList.add('active');
        document.body.classList.add('no-scroll');
    });

    const closeCart = () => {
        cartDrawer.classList.remove('active');
        document.body.classList.remove('no-scroll');
    };

    cartClose?.addEventListener('click', closeCart);
    cartOverlay?.addEventListener('click', closeCart);

    checkoutBtn?.addEventListener('click', () => {
        if (cart.items.length > 0) {
            window.location.href = 'checkout.html';
        } else {
            cart.showToast('warning', 'Cart Empty', 'Add some products to your cart first!');
        }
    });
}

// ================================================
// WISHLIST DRAWER
// ================================================

function initWishlistDrawer() {
    const wishlistBtn = document.getElementById('wishlistBtn');
    const wishlistDrawer = document.getElementById('wishlistDrawer');
    const wishlistClose = document.getElementById('wishlistClose');
    const wishlistOverlay = document.querySelector('.wishlist-overlay');

    if (!wishlistBtn || !wishlistDrawer) return;

    wishlistBtn.addEventListener('click', () => {
        wishlistDrawer.classList.add('active');
        document.body.classList.add('no-scroll');
    });

    const closeWishlist = () => {
        wishlistDrawer.classList.remove('active');
        document.body.classList.remove('no-scroll');
    };

    wishlistClose?.addEventListener('click', closeWishlist);
    wishlistOverlay?.addEventListener('click', closeWishlist);
}

// ================================================
// SEARCH
// ================================================

function initSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchClose = document.getElementById('searchClose');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    if (!searchBtn || !searchOverlay) return;

    searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        searchInput?.focus();
        document.body.classList.add('no-scroll');
    });

    const closeSearch = () => {
        searchOverlay.classList.remove('active');
        document.body.classList.remove('no-scroll');
        if (searchInput) searchInput.value = '';
        if (searchResults) searchResults.innerHTML = '';
    };

    searchClose?.addEventListener('click', closeSearch);
    searchOverlay?.addEventListener('click', (e) => {
        if (e.target === searchOverlay) closeSearch();
    });

    // Search functionality
    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query.length < 2) {
            searchResults.innerHTML = '';
            return;
        }

        const filtered = products.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.category.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
        );

        if (filtered.length === 0) {
            searchResults.innerHTML = '<p style="text-align: center; color: var(--text-muted);">No products found</p>';
            return;
        }

        searchResults.innerHTML = filtered.slice(0, 5).map(product => `
            <div class="search-result-item" data-id="${product.id}">
                <img src="${product.image}" alt="${product.name}">
                <div class="search-result-info">
                    <h4>${product.name}</h4>
                    <p>$${product.price.toFixed(2)}</p>
                </div>
            </div>
        `).join('');

        // Add click handlers
        searchResults.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const id = parseInt(item.dataset.id);
                const product = products.find(p => p.id === id);
                if (product) {
                    closeSearch();
                    showQuickView(product);
                }
            });
        });
    });
}

// ================================================
// THEME TOGGLE
// ================================================

function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    // Load saved theme
    const savedTheme = localStorage.getItem('nexus_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('nexus_theme', newTheme);
    });
}

// ================================================
// HAMBURGER MENU
// ================================================

function initHamburger() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });

    // Close on link click
    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });
}

// ================================================
// PRODUCT CAROUSEL
// ================================================

function renderProducts() {
    const carousel = document.getElementById('productCarousel');
    if (!carousel) return;

    // Duplicate products for infinite scroll
    const displayProducts = [...products, ...products];

    carousel.innerHTML = displayProducts.map((product, index) => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-card-inner">
                ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge}</span>` : ''}
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    <div class="product-overlay">
                        <div class="product-actions">
                            <button class="product-action-btn quick-view" data-id="${product.id}" title="Quick View">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                    <circle cx="12" cy="12" r="3"></circle>
                                </svg>
                            </button>
                            <button class="product-action-btn add-to-wishlist" data-id="${product.id}" title="Add to Wishlist">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                </svg>
                            </button>
                            <button class="product-action-btn add-to-cart" data-id="${product.id}" title="Add to Cart">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                                    <line x1="3" y1="6" x2="21" y2="6"></line>
                                    <path d="M16 10a4 4 0 0 1-8 0"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-title">
                        <a href="product.html?id=${product.id}">${product.name}</a>
                    </h3>
                    <div class="product-rating">
                        <div class="rating-stars">
                            ${generateStars(product.rating)}
                        </div>
                        <span class="rating-count">(${product.reviews})</span>
                    </div>
                    <div class="product-price">
                        <span class="current-price">$${product.price.toFixed(2)}</span>
                        ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Add event listeners
    initProductActions();
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    let stars = '';

    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars += '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>';
        } else if (i === fullStars && hasHalf) {
            stars += '<svg viewBox="0 0 24 24" fill="currentColor"><defs><linearGradient id="half"><stop offset="50%" stop-color="currentColor"/><stop offset="50%" stop-color="transparent"/></linearGradient></defs><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="url(#half)" stroke="currentColor" stroke-width="1"/></svg>';
        } else {
            stars += '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>';
        }
    }

    return stars;
}

function initProductActions() {
    // Quick View
    document.querySelectorAll('.quick-view').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            const product = products.find(p => p.id === id);
            if (product) showQuickView(product);
        });
    });

    // Add to Wishlist
    document.querySelectorAll('.add-to-wishlist').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            const product = products.find(p => p.id === id);
            if (product) {
                cart.addToWishlist(product);
                btn.classList.toggle('active');
            }
        });
    });

    // Add to Cart
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            const product = products.find(p => p.id === id);
            if (product) {
                cart.addToCart(product);
            }
        });
    });
}

// ================================================
// SHOWCASE 3D
// ================================================

function initShowcase() {
    const showcase = document.querySelector('.showcase-ring');
    if (!showcase) return;

    const items = showcase.querySelectorAll('.ring-item');
    const centerProduct = document.querySelector('.center-product img');
    
    if (items.length === 0) return;

    // Click to select item
    items.forEach(item => {
        item.addEventListener('click', () => {
            const index = parseInt(item.dataset.index);
            const product = products[index];
            if (product && centerProduct) {
                centerProduct.src = product.image;
                
                // Animate
                centerProduct.style.animation = 'none';
                centerProduct.offsetHeight; // Trigger reflow
                centerProduct.style.animation = 'centerPulse 3s ease-in-out infinite';
            }
        });
    });
}

// ================================================
// NEWSLETTER
// ================================================

function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input').value;
        
        if (email) {
            cart.showToast('success', 'Subscribed!', 'Thank you for subscribing to our newsletter.');
            form.reset();
        }
    });
}

// ================================================
// QUICK VIEW MODAL
// ================================================

function showQuickView(product) {
    const modal = document.getElementById('quickViewModal');
    const modalProduct = document.getElementById('modalProduct');
    
    if (!modal || !modalProduct) return;

    modalProduct.innerHTML = `
        <div class="modal-product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="modal-product-info">
            <span class="modal-product-category">${product.category}</span>
            <h2 class="modal-product-title">${product.name}</h2>
            <div class="modal-product-rating">
                <div class="rating-stars">${generateStars(product.rating)}</div>
                <span>(${product.reviews} reviews)</span>
            </div>
            <div class="modal-product-price">
                <span class="modal-current-price">$${product.price.toFixed(2)}</span>
                ${product.originalPrice ? `<span class="modal-original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
            </div>
            <p class="modal-product-description">${product.description}</p>
            <div class="modal-product-actions">
                <div class="quantity-selector">
                    <button class="qty-minus">-</button>
                    <span class="qty-value">1</span>
                    <button class="qty-plus">+</button>
                </div>
                <button class="btn-3d primary add-to-cart-modal" data-id="${product.id}">
                    <span class="btn-face front">Add to Cart</span>
                    <span class="btn-face back">Add to Cart</span>
                    <span class="btn-face left">Add to Cart</span>
                    <span class="btn-face right">Add to Cart</span>
                    <span class="btn-face top">Add to Cart</span>
                    <span class="btn-face bottom">Add to Cart</span>
                </button>
            </div>
        </div>
    `;

    // Quantity selector
    const qtyMinus = modalProduct.querySelector('.qty-minus');
    const qtyPlus = modalProduct.querySelector('.qty-plus');
    const qtyValue = modalProduct.querySelector('.qty-value');
    let qty = 1;

    qtyMinus?.addEventListener('click', () => {
        if (qty > 1) {
            qty--;
            qtyValue.textContent = qty;
        }
    });

    qtyPlus?.addEventListener('click', () => {
        qty++;
        qtyValue.textContent = qty;
    });

    // Add to cart
    const addToCartBtn = modalProduct.querySelector('.add-to-cart-modal');
    addToCartBtn?.addEventListener('click', () => {
        const prod = products.find(p => p.id === product.id);
        if (prod) {
            cart.addItem(prod, qty);
            closeModal();
        }
    });

    modal.classList.add('active');
    document.body.classList.add('no-scroll');
}

function initModal() {
    const modal = document.getElementById('quickViewModal');
    const modalClose = document.getElementById('modalClose');
    const modalOverlay = document.querySelector('.modal-overlay');

    modalClose?.addEventListener('click', closeModal);
    modalOverlay?.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

function closeModal() {
    const modal = document.getElementById('quickViewModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }
}

// ================================================
// PAGE TRANSITION
// ================================================

function initPageTransition() {
    const transition = document.querySelector('.page-transition');
    if (!transition) return;

    // Add transition to all internal links
    document.querySelectorAll('a').forEach(link => {
        const href = link.getAttribute('href');
        
        if (href && !href.startsWith('#') && !href.startsWith('http') && !href.startsWith('mailto:')) {
            link.addEventListener('click', (e) => {
                // Skip if it's the current page
                if (href === window.location.pathname.split('/').pop()) return;
                
                e.preventDefault();
                transition.classList.add('active');
                
                setTimeout(() => {
                    window.location.href = href;
                }, 500);
            });
        }
    });
}

// ================================================
// EXPORT FOR GLOBAL USE
// ================================================

window.showQuickView = showQuickView;
window.closeModal = closeModal;
window.renderProducts = renderProducts;

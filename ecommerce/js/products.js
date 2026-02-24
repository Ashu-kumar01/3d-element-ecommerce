// ================================================
// NEXUS - Products Data
// ================================================

const products = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        slug: "premium-wireless-headphones",
        category: "electronics",
        price: 299.99,
        originalPrice: 399.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1524678606372-8dd404765660?w=600&h=600&fit=crop"
        ],
        rating: 4.8,
        reviews: 234,
        description: "Experience unparalleled audio quality with our premium wireless headphones. Featuring active noise cancellation, 40-hour battery life, and plush memory foam ear cushions for ultimate comfort.",
        features: ["Active Noise Cancellation", "40-hour battery life", "Premium sound quality", "Memory foam cushions", "Bluetooth 5.0"],
        inStock: true,
        badge: "bestseller",
        stock: 50
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        slug: "smart-watch-pro",
        category: "electronics",
        price: 449.99,
        originalPrice: 549.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&h=600&fit=crop"
        ],
        rating: 4.9,
        reviews: 189,
        description: "The ultimate smart watch for the modern professional. Track your health, stay connected, and look stylish with our premium smart watch featuring AMOLED display.",
        features: ["AMOLED Display", "7-day battery", "Health tracking", "Water resistant", "GPS"],
        inStock: true,
        badge: "new",
        stock: 30
    },
    {
        id: 3,
        name: "Designer Sunglasses",
        slug: "designer-sunglasses",
        category: "fashion",
        price: 189.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=600&fit=crop"
        ],
        rating: 4.7,
        reviews: 92,
        description: "Premium polarized sunglasses with UV400 protection. Crafted with lightweight titanium frames for all-day comfort.",
        features: ["UV400 Protection", "Polarized lenses", "Titanium frames", "Scratch resistant"],
        inStock: true,
        badge: null,
        stock: 100
    },
    {
        id: 4,
        name: "Minimalist Backpack",
        slug: "minimalist-backpack",
        category: "fashion",
        price: 129.99,
        originalPrice: 179.99,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop"
        ],
        rating: 4.6,
        reviews: 156,
        description: "Sleek and functional backpack designed for the modern commuter. Features dedicated laptop compartment and water-resistant material.",
        features: ["15-inch laptop compartment", "Water-resistant", "USB charging port", "Hidden pockets"],
        inStock: true,
        badge: "sale",
        stock: 75
    },
    {
        id: 5,
        name: "Running Shoes Elite",
        slug: "running-shoes-elite",
        category: "sports",
        price: 179.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=600&fit=crop"
        ],
        rating: 4.9,
        reviews: 312,
        description: "Professional-grade running shoes with responsive cushioning and breathable mesh upper. Perfect for marathons and daily training.",
        features: ["Responsive cushioning", "Breathable mesh", "Carbon fiber plate", "Lightweight design"],
        inStock: true,
        badge: "bestseller",
        stock: 45
    },
    {
        id: 6,
        name: "Wireless Earbuds",
        slug: "wireless-earbuds",
        category: "electronics",
        price: 159.99,
        originalPrice: 199.99,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&h=600&fit=crop"
        ],
        rating: 4.7,
        reviews: 445,
        description: "True wireless earbuds with premium sound quality and active noise cancellation. 24-hour total battery life with charging case.",
        features: ["Active Noise Cancellation", "24-hour battery", "Touch controls", "Water resistant"],
        inStock: true,
        badge: null,
        stock: 200
    },
    {
        id: 7,
        name: "Leather Wallet",
        slug: "leather-wallet",
        category: "fashion",
        price: 89.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=600&fit=crop"
        ],
        rating: 4.8,
        reviews: 78,
        description: "Handcrafted genuine leather wallet with RFID blocking technology. Slim design that fits perfectly in your front pocket.",
        features: ["RFID blocking", "Genuine leather", "Slim design", "Multiple card slots"],
        inStock: true,
        badge: "new",
        stock: 60
    },
    {
        id: 8,
        name: "Smart Speaker",
        slug: "smart-speaker",
        category: "electronics",
        price: 199.99,
        originalPrice: 249.99,
        image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1543512214-318c7553f230?w=600&h=600&fit=crop"
        ],
        rating: 4.6,
        reviews: 267,
        description: "Premium smart speaker with immersive 360-degree sound. Control your smart home with voice commands.",
        features: ["360-degree sound", "Voice control", "Multi-room audio", "Smart home hub"],
        inStock: true,
        badge: null,
        stock: 85
    },
    {
        id: 9,
        name: "Yoga Mat Premium",
        slug: "yoga-mat-premium",
        category: "sports",
        price: 79.99,
        originalPrice: 99.99,
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=600&fit=crop"
        ],
        rating: 4.9,
        reviews: 189,
        description: "Extra thick yoga mat with superior grip and cushioning. Eco-friendly materials for sustainable practice.",
        features: ["6mm thickness", "Non-slip surface", "Eco-friendly", "Carrying strap"],
        inStock: true,
        badge: "bestseller",
        stock: 120
    },
    {
        id: 10,
        name: "Gaming Mouse",
        slug: "gaming-mouse",
        category: "electronics",
        price: 129.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&h=600&fit=crop"
        ],
        rating: 4.8,
        reviews: 334,
        description: "Professional gaming mouse with customizable RGB lighting and programmable buttons. Ultra-precise optical sensor.",
        features: ["RGB lighting", "16000 DPI", "Programmable buttons", "Ergonomic design"],
        inStock: true,
        badge: "new",
        stock: 90
    },
    {
        id: 11,
        name: "Mechanical Keyboard",
        slug: "mechanical-keyboard",
        category: "electronics",
        price: 179.99,
        originalPrice: 229.99,
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600&h=600&fit=crop"
        ],
        rating: 4.9,
        reviews: 421,
        description: "Premium mechanical keyboard with hot-swappable switches and per-key RGB lighting. Aircraft-grade aluminum frame.",
        features: ["Hot-swappable switches", "Per-key RGB", "Aluminum frame", "USB-C"],
        inStock: true,
        badge: "bestseller",
        stock: 55
    },
    {
        id: 12,
        name: "Fitness Tracker",
        slug: "fitness-tracker",
        category: "electronics",
        price: 99.99,
        originalPrice: 149.99,
        image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&h=600&fit=crop"
        ],
        rating: 4.5,
        reviews: 198,
        description: "Sleek fitness tracker with 24/7 heart rate monitoring, sleep tracking, and 10-day battery life. Swim-proof design.",
        features: ["Heart rate monitoring", "Sleep tracking", "10-day battery", "Swim-proof"],
        inStock: true,
        badge: "sale",
        stock: 150
    }
];

const categories = [
    {
        id: "electronics",
        name: "Electronics",
        slug: "electronics",
        icon: "devices",
        count: 5,
        image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=400&fit=crop"
    },
    {
        id: "fashion",
        name: "Fashion",
        slug: "fashion",
        icon: "shopping-bag",
        count: 3,
        image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop"
    },
    {
        id: "home",
        name: "Home & Living",
        slug: "home",
        icon: "home",
        count: 0,
        image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400&h=400&fit=crop"
    },
    {
        id: "sports",
        name: "Sports",
        slug: "sports",
        icon: "activity",
        count: 2,
        image: "https://images.unsplash.com/photo-1461896836934- voices-45c481d6b93?w=400&h=400&fit=crop"
    }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { products, categories };
}

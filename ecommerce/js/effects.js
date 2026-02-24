// ================================================
// NEXUS - 3D Effects & Animations
// ================================================

class Effects {
    constructor() {
        this.cursorFollower = null;
        this.particlesCanvas = null;
        this.ctx = null;
        this.particles = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.init();
    }

    init() {
        this.initCursor();
        this.initParticles();
        this.initTiltCards();
        this.initNavbar();
        this.initRevealAnimations();
    }

    // Mouse Follower
    initCursor() {
        this.cursorFollower = document.querySelector('.cursor-follower');
        if (!this.cursorFollower) return;

        const cursorInner = this.cursorFollower.querySelector('.cursor-inner');
        
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
            
            if (cursorInner) {
                cursorInner.style.transform = `translate(-50%, -50%) translate(${e.clientX}px, ${e.clientY}px)`;
            }
        });

        // Add hover effect to interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .product-card, .category-card');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursorFollower.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                this.cursorFollower.classList.remove('hover');
            });
        });
    }

    // Particle Background
    initParticles() {
        this.particlesCanvas = document.getElementById('particles-canvas');
        if (!this.particlesCanvas) return;

        this.ctx = this.particlesCanvas.getContext('2d');
        this.resizeCanvas();
        this.createParticles();
        this.animateParticles();

        window.addEventListener('resize', () => this.resizeCanvas());
    }

    resizeCanvas() {
        if (!this.particlesCanvas) return;
        this.particlesCanvas.width = window.innerWidth;
        this.particlesCanvas.height = window.innerHeight;
    }

    createParticles() {
        const particleCount = Math.floor((window.innerWidth * window.innerHeight) / 15000);
        this.particles = [];

        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.particlesCanvas.width,
                y: Math.random() * this.particlesCanvas.height,
                radius: Math.random() * 2 + 0.5,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                alpha: Math.random() * 0.5 + 0.2,
                color: this.getRandomColor()
            });
        }
    }

    getRandomColor() {
        const colors = [
            '99, 102, 241',  // Primary
            '236, 72, 153',  // Secondary
            '6, 182, 212',   // Accent
            '16, 185, 129',  // Success
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    animateParticles() {
        if (!this.ctx || !this.particlesCanvas) return;

        this.ctx.clearRect(0, 0, this.particlesCanvas.width, this.particlesCanvas.height);

        this.particles.forEach(particle => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Boundary check
            if (particle.x < 0 || particle.x > this.particlesCanvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.particlesCanvas.height) particle.vy *= -1;

            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(${particle.color}, ${particle.alpha})`;
            this.ctx.fill();

            // Draw connections
            this.particles.forEach(other => {
                const dx = particle.x - other.x;
                const dy = particle.y - other.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(${particle.color}, ${0.15 * (1 - distance / 120)})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.moveTo(particle.x, particle.y);
                    this.ctx.lineTo(other.x, other.y);
                    this.ctx.stroke();
                }
            });
        });

        // Mouse interaction
        this.particles.forEach(particle => {
            const dx = this.mouseX - particle.x;
            const dy = this.mouseY - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
                const force = (150 - distance) / 150;
                particle.vx += (dx / distance) * force * 0.02;
                particle.vy += (dy / distance) * force * 0.02;
            }
        });

        requestAnimationFrame(() => this.animateParticles());
    }

    // 3D Tilt Cards
    initTiltCards() {
        const cards = document.querySelectorAll('.product-card, .category-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => this.handleTilt(e, card));
            card.addEventListener('mouseleave', () => this.resetTilt(card));
        });
    }

    handleTilt(e, card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / centerY * -10;
        const rotateY = (x - centerX) / centerX * 10;

        const inner = card.querySelector('.product-card-inner, .category-3d');
        if (inner) {
            inner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        }
    }

    resetTilt(card) {
        const inner = card.querySelector('.product-card-inner, .category-3d');
        if (inner) {
            inner.style.transform = '';
        }
    }

    // Navbar scroll effect
    initNavbar() {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;

        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
        });
    }

    // Scroll reveal animations
    initRevealAnimations() {
        const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        reveals.forEach(el => observer.observe(el));
    }

    // Hero parallax effect
    initHeroParallax() {
        const hero = document.getElementById('hero');
        if (!hero) return;

        window.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.clientX) / 50;
            const y = (window.innerHeight / 2 - e.clientY) / 50;

            const hero3D = document.getElementById('hero3D');
            if (hero3D) {
                hero3D.style.transform = `perspective(1500px) rotateY(${x}deg) rotateX(${y}deg)`;
            }
        });
    }

    // Number counter animation
    animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);

        const updateCounter = () => {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };

        updateCounter();
    }

    // Initialize counters
    initCounters() {
        const counters = document.querySelectorAll('[data-count]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.dataset.count);
                    this.animateCounter(entry.target, target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => observer.observe(counter));
    }
}

// 3D Button Effects
class Button3DEffects {
    constructor() {
        this.init();
    }

    init() {
        this.initMagneticButtons();
        this.initRippleEffects();
    }

    initMagneticButtons() {
        const buttons = document.querySelectorAll('.btn-3d');
        
        buttons.forEach(btn => {
            btn.addEventListener('mousemove', (e) => this.handleMagneticEffect(e, btn));
            btn.addEventListener('mouseleave', () => this.resetMagneticEffect(btn));
        });
    }

    handleMagneticEffect(e, btn) {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    }

    resetMagneticEffect(btn) {
        btn.style.transform = '';
    }

    initRippleEffects() {
        const buttons = document.querySelectorAll('.ripple');
        
        buttons.forEach(btn => {
            btn.addEventListener('click', (e) => this.createRipple(e, btn));
        });
    }

    createRipple(e, btn) {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            width: 0;
            height: 0;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            pointer-events: none;
        `;

        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';

        btn.style.position = 'relative';
        btn.style.overflow = 'hidden';
        btn.appendChild(ripple);

        // Animate
        ripple.animate([
            { width: '0px', height: '0px', opacity: 1 },
            { width: '300px', height: '300px', opacity: 0 }
        ], {
            duration: 600,
            easing: 'ease-out'
        });

        setTimeout(() => ripple.remove(), 600);
    }
}

// Page Transitions
class PageTransitions {
    constructor() {
        this.init();
    }

    init() {
        this.initTransitionLinks();
    }

    initTransitionLinks() {
        const links = document.querySelectorAll('a');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href && !href.startsWith('#') && !href.startsWith('http')) {
                    e.preventDefault();
                    this.transitionTo(href);
                }
            });
        });
    }

    transitionTo(url) {
        const transition = document.querySelector('.page-transition');
        if (!transition) {
            window.location.href = url;
            return;
        }

        transition.classList.add('active');
        
        setTimeout(() => {
            window.location.href = url;
        }, 500);
    }
}

// Initialize effects when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.effects = new Effects();
    window.buttonEffects = new Button3DEffects();
    window.pageTransitions = new PageTransitions();
    window.effects.initCounters();
    window.effects.initHeroParallax();
});

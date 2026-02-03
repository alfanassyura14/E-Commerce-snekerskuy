// Smooth scrolling untuk navigasi
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Brand Logos Carousel
class BrandLogosCarousel {
    constructor() {
        this.carousel = document.querySelector('.brand-logos-carousel');
        if (!this.carousel) return;
        
        this.init();
    }
    
    init() {
        // Clone all logos multiple times for seamless loop
        const logos = Array.from(this.carousel.children);
        const cloneCount = 3; // Clone 3 times for smooth infinite scroll
        
        for (let i = 0; i < cloneCount; i++) {
            logos.forEach(logo => {
                const clone = logo.cloneNode(true);
                this.carousel.appendChild(clone);
            });
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new BrandLogosCarousel();
    
    // Animasi scroll untuk produk cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe semua product cards
    const cards = document.querySelectorAll('.product-card, .category-card, .testimonial-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease-out';
        observer.observe(card);
    });
    
    // Testimonials Carousel
    new TestimonialsCarousel();
});

// Shopping cart counter (simulasi)
let cartCount = 0;
const cartIcon = document.querySelector('.fa-shopping-cart');

// Fungsi untuk menambahkan produk ke cart
function addToCart() {
    cartCount++;
    updateCartBadge();
}

function updateCartBadge() {
    // Hapus badge lama jika ada
    const oldBadge = document.querySelector('.cart-badge');
    if (oldBadge) {
        oldBadge.remove();
    }

    // Tambahkan badge baru jika ada item
    if (cartCount > 0 && cartIcon) {
        const badge = document.createElement('span');
        badge.className = 'cart-badge';
        badge.textContent = cartCount;
        badge.style.cssText = `
            position: absolute;
            top: -8px;
            right: -8px;
            background: #c41e3a;
            color: white;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            font-weight: bold;
        `;
        
        // Buat wrapper untuk icon jika belum ada
        if (!cartIcon.parentElement.classList.contains('cart-wrapper')) {
            const wrapper = document.createElement('div');
            wrapper.className = 'cart-wrapper';
            wrapper.style.position = 'relative';
            cartIcon.parentNode.insertBefore(wrapper, cartIcon);
            wrapper.appendChild(cartIcon);
        }
        
        cartIcon.parentElement.appendChild(badge);
    }
}

// Event listener untuk product cards
document.addEventListener('DOMContentLoaded', () => {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('click', function() {
            addToCart();
            
            // Animasi feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            // Notifikasi sederhana
            showNotification('Produk ditambahkan ke keranjang!');
        });
    });
});

// Fungsi notifikasi sederhana
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2000);
}

// CSS untuk animasi notifikasi
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        if (emailInput.value) {
            showNotification('Terima kasih! Email Anda telah terdaftar.');
            emailInput.value = '';
        }
    });
}

// Search functionality
const searchBar = document.querySelector('.search-bar');
if (searchBar) {
    searchBar.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        
        if (searchTerm.length > 2) {
            const products = document.querySelectorAll('.product-card');
            products.forEach(product => {
                const productName = product.querySelector('.product-name').textContent.toLowerCase();
                if (productName.includes(searchTerm)) {
                    product.style.display = 'block';
                    product.style.border = '2px solid #c41e3a';
                } else {
                    product.style.display = 'none';
                }
            });
        } else {
            // Reset semua produk jika search kosong
            const products = document.querySelectorAll('.product-card');
            products.forEach(product => {
                product.style.display = 'block';
                product.style.border = 'none';
            });
        }
    });
}

// Testimonials Carousel Functionality
class TestimonialsCarousel {
    constructor() {
        this.currentIndex = 0;
        this.itemsPerView = 3;
        this.itemWidth = 0;
        this.totalItems = 0;
        this.autoPlayInterval = null;
        
        this.grid = document.querySelector('.testimonials-grid');
        this.prevBtn = document.querySelector('.prev-btn');
        this.nextBtn = document.querySelector('.next-btn');
        
        if (!this.grid || !this.prevBtn || !this.nextBtn) return;
        
        this.init();
    }
    
    init() {
        this.totalItems = document.querySelectorAll('.testimonial-card').length;
        this.setupEventListeners();
        this.calculateDimensions();
        this.startAutoPlay();
    }
    
    setupEventListeners() {
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        window.addEventListener('resize', () => this.calculateDimensions());
        
        // Pause autoplay on hover
        this.grid?.parentElement?.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.grid?.parentElement?.addEventListener('mouseleave', () => this.startAutoPlay());
    }
    
    calculateDimensions() {
        // Responsive items per view
        const screenWidth = window.innerWidth;
        if (screenWidth < 768) {
            this.itemsPerView = 1;
        } else if (screenWidth < 1024) {
            this.itemsPerView = 2;
        } else {
            this.itemsPerView = 3;
        }
    }
    
    nextSlide() {
        this.stopAutoPlay();
        const maxIndex = this.totalItems - this.itemsPerView;
        
        if (this.currentIndex < maxIndex) {
            this.currentIndex++;
        } else {
            this.currentIndex = 0;
        }
        
        this.updateCarousel();
        this.startAutoPlay();
    }
    
    prevSlide() {
        this.stopAutoPlay();
        
        if (this.currentIndex > 0) {
            this.currentIndex--;
        } else {
            this.currentIndex = this.totalItems - this.itemsPerView;
        }
        
        this.updateCarousel();
        this.startAutoPlay();
    }
    
    updateCarousel() {
        if (!this.grid) return;
        
        const offset = (this.currentIndex * 100) / this.itemsPerView;
        this.grid.style.transform = `translateX(-${offset}%)`;
    }
    
    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 5000); // Change slide every 5 seconds
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
    }
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TestimonialsCarousel();
    
    // Cart page functionality
    if (document.querySelector('.cart-section')) {
        initCartPage();
    }
});

// Cart Page Functions
function initCartPage() {
    const plusButtons = document.querySelectorAll('.plus-btn');
    const minusButtons = document.querySelectorAll('.minus-btn');
    const removeButtons = document.querySelectorAll('.remove-btn');
    const checkoutBtn = document.querySelector('.btn-checkout');
    const promoBtn = document.querySelector('.btn-promo');
    
    // Quantity increment
    plusButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.parentElement.querySelector('.qty-input');
            let quantity = parseInt(input.value);
            quantity++;
            input.value = quantity;
            updateCartTotal();
        });
    });
    
    // Quantity decrement
    minusButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.parentElement.querySelector('.qty-input');
            let quantity = parseInt(input.value);
            if (quantity > 1) {
                quantity--;
                input.value = quantity;
                updateCartTotal();
            }
        });
    });
    
    // Remove item
    removeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const cartItem = this.closest('.cart-item');
            cartItem.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                cartItem.remove();
                updateCartTotal();
                checkEmptyCart();
            }, 300);
        });
    });
    
    // Checkout
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            showNotification('Proceeding to checkout...');
            setTimeout(() => {
                // Redirect to checkout page (not implemented yet)
                console.log('Checkout clicked');
            }, 1500);
        });
    }
    
    // Apply promo code
    if (promoBtn) {
        promoBtn.addEventListener('click', () => {
            const promoInput = document.querySelector('.promo-input');
            const code = promoInput.value.trim();
            
            if (code === 'SAVE10') {
                showNotification('Promo code applied! 10% discount');
                promoInput.value = '';
                updateCartTotal(10); // Apply 10% discount
            } else if (code) {
                showNotification('Invalid promo code');
            } else {
                showNotification('Please enter a promo code');
            }
        });
    }
    
    // Add animation styles
    addCartAnimations();
}

function updateCartTotal(discount = 0) {
    const cartItems = document.querySelectorAll('.cart-item');
    let subtotal = 0;
    
    cartItems.forEach(item => {
        const priceText = item.querySelector('.price').textContent;
        const price = parseInt(priceText.replace(/[^\d]/g, ''));
        const quantity = parseInt(item.querySelector('.qty-input').value);
        
        // Update total for this item
        const total = price * quantity;
        item.querySelector('.total').textContent = 'Rp.' + total.toLocaleString('id-ID');
        
        subtotal += total;
    });
    
    // Calculate totals
    const shipping = 50000;
    let tax = Math.floor(subtotal * 0.1);
    let total = subtotal + shipping + tax;
    
    // Apply discount if provided
    if (discount > 0) {
        const discountAmount = Math.floor(subtotal * (discount / 100));
        total -= discountAmount;
    }
    
    // Update summary
    const summaryRows = document.querySelectorAll('.summary-row');
    if (summaryRows.length >= 4) {
        summaryRows[0].querySelector('span:last-child').textContent = 'Rp.' + subtotal.toLocaleString('id-ID');
        summaryRows[1].querySelector('span:last-child').textContent = 'Rp.' + shipping.toLocaleString('id-ID');
        summaryRows[2].querySelector('span:last-child').textContent = 'Rp.' + tax.toLocaleString('id-ID');
        
        // Update total row
        const totalRow = document.querySelector('.total-row');
        if (totalRow) {
            totalRow.querySelector('span:last-child').textContent = 'Rp.' + total.toLocaleString('id-ID');
        }
    }
    
    // Update items count
    const itemsCount = cartItems.length;
    const countElement = document.querySelector('.cart-items-count');
    if (countElement) {
        countElement.textContent = itemsCount + ' ' + (itemsCount === 1 ? 'item' : 'items') + ' in cart';
    }
}

function checkEmptyCart() {
    const cartItems = document.querySelectorAll('.cart-item');
    if (cartItems.length === 0) {
        const cartItemsContainer = document.querySelector('.cart-items');
        if (cartItemsContainer) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <h2>Your cart is empty</h2>
                    <p>Add some items to get started</p>
                    <a href="index.html" class="btn-continue-shopping">Continue Shopping</a>
                </div>
            `;
        }
    }
}

function addCartAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeOut {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(-20px);
            }
        }
    `;
    document.head.appendChild(style);
}

// Product Detail Page Functions
function initProductDetailPage() {
    if (!document.querySelector('.product-detail-section')) return;
    
    // Thumbnail gallery
    initThumbnailGallery();
    
    // Size selection
    initSizeSelection();
    
    // Color selection
    initColorSelection();
    
    // Quantity selector
    initQuantitySelector();
    
    // Add to cart
    initAddToCart();
    
    // Wishlist
    initWishlist();
    
    // Tabs
    initProductTabs();
    
    // FAQ
    initFAQ();
}

function initThumbnailGallery() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('mainImage');
    
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            const imageSrc = this.getAttribute('data-image');
            mainImage.src = imageSrc;
            
            // Update active thumbnail
            thumbnails.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function initSizeSelection() {
    const sizeButtons = document.querySelectorAll('.size-btn');
    
    sizeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (!this.disabled) {
                sizeButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
}

function initColorSelection() {
    const colorButtons = document.querySelectorAll('.color-btn');
    
    colorButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            colorButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function initQuantitySelector() {
    const minusBtn = document.querySelector('.quantity-selector .minus-btn');
    const plusBtn = document.querySelector('.quantity-selector .plus-btn');
    const qtyInput = document.querySelector('.quantity-selector .qty-input');
    
    if (minusBtn && plusBtn && qtyInput) {
        minusBtn.addEventListener('click', () => {
            let qty = parseInt(qtyInput.value);
            if (qty > 1) {
                qtyInput.value = qty - 1;
            }
        });
        
        plusBtn.addEventListener('click', () => {
            let qty = parseInt(qtyInput.value);
            if (qty < 10) {
                qtyInput.value = qty + 1;
            }
        });
    }
}

function initAddToCart() {
    const addToCartBtn = document.querySelector('.btn-add-to-cart');
    
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const size = document.querySelector('.size-btn.active');
            const color = document.querySelector('.color-btn.active');
            const quantity = document.querySelector('.quantity-selector .qty-input').value;
            
            if (!size) {
                showNotification('Please select a size');
                return;
            }
            
            if (!color) {
                showNotification('Please select a color');
                return;
            }
            
            // Add to cart animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            // Add item to cart
            cartCount += parseInt(quantity);
            updateCartBadge();
            
            showNotification(`Product added to cart! Quantity: ${quantity}`);
        });
    }
}

function initWishlist() {
    const wishlistBtn = document.querySelector('.btn-wishlist');
    
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', function() {
            this.classList.toggle('liked');
            
            if (this.classList.contains('liked')) {
                showNotification('Added to wishlist');
            } else {
                showNotification('Removed from wishlist');
            }
        });
    }
}

function initProductTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Deactivate all tabs
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Activate selected tab
            this.classList.add('active');
            document.getElementById(tabName).classList.add('active');
        });
    });
}

function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            
            // Close other items
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                }
            });
            
            // Toggle current item
            faqItem.classList.toggle('active');
        });
    });
}

// Initialize product detail when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initProductDetailPage();
});

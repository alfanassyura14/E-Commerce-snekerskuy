// Product Detail Page Specific JavaScript

function initProductDetailPage() {
    if (!document.querySelector('.product-detail-section')) return;
    
    initThumbnailGallery();
    initSizeSelection();
    initColorSelection();
    initQuantitySelector();
    initAddToCart();
    initWishlist();
    initProductTabs();
    initFAQ();
}

function initThumbnailGallery() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('mainImage');
    
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            const imageSrc = this.getAttribute('data-image');
            mainImage.src = imageSrc;
            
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
            
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            if (typeof addToCart === 'function') {
                addToCart();
            }
            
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
            
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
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
            
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                }
            });
            
            faqItem.classList.toggle('active');
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initProductDetailPage();
});

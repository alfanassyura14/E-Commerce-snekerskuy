// Related Products / You Might Also Like JavaScript

class RelatedProductsCarousel {
    constructor() {
        this.container = document.querySelector('.related-products-carousel-container');
        this.carousel = document.querySelector('.related-products-carousel');
        this.prevBtn = document.querySelector('.carousel-btn-prev-related');
        this.nextBtn = document.querySelector('.carousel-btn-next-related');
        
        if (!this.carousel) return;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.checkScroll();
        window.addEventListener('resize', () => this.checkScroll());
    }
    
    setupEventListeners() {
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.scroll(-300));
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.scroll(300));
        }
        
        if (this.carousel) {
            this.carousel.addEventListener('scroll', () => this.checkScroll());
        }
    }
    
    scroll(amount) {
        this.carousel.scrollBy({
            left: amount,
            behavior: 'smooth'
        });
    }
    
    checkScroll() {
        if (!this.carousel) return;
        
        const scrollLeft = this.carousel.scrollLeft;
        const scrollWidth = this.carousel.scrollWidth;
        const clientWidth = this.carousel.clientWidth;
        
        if (this.prevBtn) {
            this.prevBtn.style.opacity = scrollLeft > 0 ? '1' : '0.3';
            this.prevBtn.style.pointerEvents = scrollLeft > 0 ? 'auto' : 'none';
        }
        
        if (this.nextBtn) {
            const canScrollRight = scrollLeft < (scrollWidth - clientWidth - 10);
            this.nextBtn.style.opacity = canScrollRight ? '1' : '0.3';
            this.nextBtn.style.pointerEvents = canScrollRight ? 'auto' : 'none';
        }
    }
}

// Product card click handler
function setupRelatedProductCards() {
    const relatedCards = document.querySelectorAll('.related-product-card');
    
    relatedCards.forEach(card => {
        card.addEventListener('click', function() {
            const productName = this.querySelector('.related-product-name').textContent;
            console.log('Related product clicked:', productName);
            // Bisa redirect ke product detail page
            // window.location.href = 'product-detail.html?id=' + productId;
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    new RelatedProductsCarousel();
    setupRelatedProductCards();
});

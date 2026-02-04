// Testimonials Carousel JavaScript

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
        
        this.grid?.parentElement?.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.grid?.parentElement?.addEventListener('mouseleave', () => this.startAutoPlay());
    }
    
    calculateDimensions() {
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
        }, 5000);
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new TestimonialsCarousel();
});

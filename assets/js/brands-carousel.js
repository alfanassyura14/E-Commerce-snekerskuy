// Brand Logos Carousel JavaScript

class BrandLogosCarousel {
    constructor() {
        this.carousel = document.querySelector('.brand-logos-carousel');
        if (!this.carousel) return;
        
        this.init();
    }
    
    init() {
        const logos = Array.from(this.carousel.children);
        const cloneCount = 3;
        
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
});

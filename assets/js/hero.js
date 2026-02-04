// Hero/Jez Section JavaScript

// Animasi scroll untuk produk cards
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe hero elements
    const heroElements = document.querySelectorAll('.jez-content, .product-card');
    heroElements.forEach(element => observer.observe(element));
});

// Add animation styles
const heroStyle = document.createElement('style');
heroStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(heroStyle);

// Scroll to view button
const shopNowBtn = document.querySelector('.btn-primary');
if (shopNowBtn) {
    shopNowBtn.addEventListener('click', function() {
        const productsSection = document.getElementById('newarrivals');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

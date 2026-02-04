// Products Section JavaScript

document.addEventListener('DOMContentLoaded', () => {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('click', function() {
            // Handle product card click
            const productName = this.querySelector('.product-name').textContent;
            console.log('Product clicked:', productName);
        });
    });

    // Handle View All button
    const viewAllBtn = document.querySelector('.btn-secondary');
    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', function() {
            window.location.href = 'category.html';
        });
    }
});

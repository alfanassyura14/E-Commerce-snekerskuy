// Newsletter Section JavaScript

const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        
        if (emailInput && emailInput.value) {
            showNotification('Terima kasih! Email Anda telah terdaftar.');
            emailInput.value = '';
        }
    });
}

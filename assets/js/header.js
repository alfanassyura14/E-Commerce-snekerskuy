// Header/Navbar JavaScript

let cartCount = 0;

const cartIcon = document.querySelector('.fa-shopping-cart');

function addToCart() {
    cartCount++;
    updateCartBadge();
}

function updateCartBadge() {
    if (cartCount > 0) {
        const oldBadge = document.querySelector('.cart-badge');
        if (oldBadge) {
            oldBadge.textContent = cartCount;
        } else {
            const wrapper = document.createElement('div');
            wrapper.style.position = 'relative';
            if (cartIcon.parentElement.tagName === 'A') {
                cartIcon.parentElement.appendChild(wrapper);
            } else {
                cartIcon.parentElement.insertBefore(wrapper, cartIcon.nextSibling);
            }

            const badge = document.createElement('span');
            badge.className = 'cart-badge';
            badge.textContent = cartCount;
            wrapper.appendChild(badge);
        }
    }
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
            const products = document.querySelectorAll('.product-card');
            products.forEach(product => {
                product.style.display = 'block';
                product.style.border = 'none';
            });
        }
    });
}

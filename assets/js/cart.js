// Cart Page Specific JavaScript

function initCartPage() {
    const plusButtons = document.querySelectorAll('.plus-btn');
    const minusButtons = document.querySelectorAll('.minus-btn');
    const removeButtons = document.querySelectorAll('.remove-btn');
    const checkoutBtn = document.querySelector('.btn-checkout');
    const promoBtn = document.querySelector('.btn-promo');
    
    plusButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.parentElement.querySelector('.qty-input');
            let quantity = parseInt(input.value);
            quantity++;
            input.value = quantity;
            updateCartTotal();
        });
    });
    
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
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            showNotification('Proceeding to checkout...');
            setTimeout(() => {
                console.log('Checkout clicked');
            }, 1500);
        });
    }
    
    if (promoBtn) {
        promoBtn.addEventListener('click', () => {
            const promoInput = document.querySelector('.promo-input');
            const code = promoInput.value.trim();
            
            if (code === 'SAVE10') {
                showNotification('Promo code applied! 10% discount');
                promoInput.value = '';
                updateCartTotal(10);
            } else if (code) {
                showNotification('Invalid promo code');
            } else {
                showNotification('Please enter a promo code');
            }
        });
    }
    
    addCartAnimations();
}

function updateCartTotal(discount = 0) {
    const cartItems = document.querySelectorAll('.cart-item');
    let subtotal = 0;
    
    cartItems.forEach(item => {
        const priceText = item.querySelector('.price').textContent;
        const price = parseInt(priceText.replace(/[^\d]/g, ''));
        const quantity = parseInt(item.querySelector('.qty-input').value);
        
        const total = price * quantity;
        item.querySelector('.total').textContent = 'Rp.' + total.toLocaleString('id-ID');
        
        subtotal += total;
    });
    
    const shipping = 50000;
    let tax = Math.floor(subtotal * 0.1);
    let total = subtotal + shipping + tax;
    
    if (discount > 0) {
        const discountAmount = Math.floor(subtotal * (discount / 100));
        total -= discountAmount;
    }
    
    const summaryRows = document.querySelectorAll('.summary-row');
    if (summaryRows.length >= 4) {
        summaryRows[0].querySelector('span:last-child').textContent = 'Rp.' + subtotal.toLocaleString('id-ID');
        summaryRows[1].querySelector('span:last-child').textContent = 'Rp.' + shipping.toLocaleString('id-ID');
        summaryRows[2].querySelector('span:last-child').textContent = 'Rp.' + tax.toLocaleString('id-ID');
        
        const totalRow = document.querySelector('.total-row');
        if (totalRow) {
            totalRow.querySelector('span:last-child').textContent = 'Rp.' + total.toLocaleString('id-ID');
        }
    }
    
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

document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.cart-section')) {
        initCartPage();
    }
});

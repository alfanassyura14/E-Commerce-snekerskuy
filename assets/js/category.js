// Category Page Specific JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-section input[type="checkbox"]');
    const applyFilterBtn = document.querySelector('.apply-filter-btn');
    
    if (applyFilterBtn) {
        applyFilterBtn.addEventListener('click', () => {
            const selectedFilters = Array.from(filterButtons)
                .filter(btn => btn.checked)
                .map(btn => btn.value);
            
            console.log('Applied filters:', selectedFilters);
            showNotification('Filters applied!');
            applyFilters(selectedFilters);
        });
    }
    
    // Sort functionality
    const sortSelect = document.querySelector('.sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            console.log('Sorting by:', this.value);
            applySorting(this.value);
        });
    }
    
    // Pagination
    const paginationBtns = document.querySelectorAll('.pagination-btn');
    paginationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (!this.disabled && !this.classList.contains('active')) {
                paginationBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                const page = this.textContent;
                console.log('Going to page:', page);
                loadPage(page);
            }
        });
    });
});

function applyFilters(filters) {
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => {
        if (filters.length === 0) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

function applySorting(sortBy) {
    console.log('Sorting by:', sortBy);
}

function loadPage(page) {
    console.log('Loading page:', page);
}

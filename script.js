document.addEventListener('DOMContentLoaded', () => {
    
    // State Active Cart Container Array
    let cart = [];

    // Select Button Objects
    const shopTabBtn = document.getElementById('shop-tab-btn');
    const accessoriesTabBtn = document.getElementById('accessories-tab-btn');
    const gadgetsTabBtn = document.getElementById('gadgets-tab-btn');
    const vehiclesTabBtn = document.getElementById('vehicles-tab-btn');
    const manageTabBtn = document.getElementById('manage-tab-btn');
    const cartBtn = document.getElementById('cart-btn');
    
    // Page Display Layout Sections
    const shopSection = document.getElementById('shop-section');
    const accessoriesSection = document.getElementById('accessories-section');
    const gadgetsSection = document.getElementById('gadgets-section');
    const vehiclesSection = document.getElementById('vehicles-section');
    const manageSection = document.getElementById('manage-section');
    const sliderView = document.getElementById('slider-view');
    
    // Dynamic Insertion Grid targets
    const shopProductsGrid = document.getElementById('shop-products-grid');
    const accessoriesProductsGrid = document.getElementById('accessories-products-grid');
    const gadgetsProductsGrid = document.getElementById('gadgets-products-grid');
    const vehiclesProductsGrid = document.getElementById('vehicles-products-grid');

    // Cart Popup UI elements
    const cartModal = document.getElementById('cart-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const cartItemsList = document.getElementById('cart-items-list');
    const cartTotalAmount = document.getElementById('cart-total-amount');
    const clearCartBtn = document.getElementById('clear-cart-btn');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    const addProductForm = document.getElementById('add-product-form');

    // Helper to clear layout classes cleanly
    function resetActiveViews() {
        shopSection.classList.add('hidden');
        accessoriesSection.classList.add('hidden');
        gadgetsSection.classList.add('hidden');
        vehiclesSection.classList.add('hidden');
        manageSection.classList.add('hidden');
        sliderView.classList.add('hidden');
    }

    // ==========================================
    // 1. NAVIGATION ROUTING LINK HANDLERS
    // ==========================================
    shopTabBtn.addEventListener('click', () => {
        resetActiveViews();
        shopSection.classList.remove('hidden');
        sliderView.classList.remove('hidden');
    });

    accessoriesTabBtn.addEventListener('click', () => {
        resetActiveViews();
        accessoriesSection.classList.remove('hidden');
        sliderView.classList.remove('hidden');
    });

    gadgetsTabBtn.addEventListener('click', () => {
        resetActiveViews();
        gadgetsSection.classList.remove('hidden');
        sliderView.classList.remove('hidden');
    });

    vehiclesTabBtn.addEventListener('click', () => {
        resetActiveViews();
        vehiclesSection.classList.remove('hidden');
        sliderView.classList.remove('hidden'); // Show layout banner on vehicles area too
    });

    manageTabBtn.addEventListener('click', () => {
        resetActiveViews();
        manageSection.classList.remove('hidden');
    });

    // ==========================================
    // 2. PROMO BANNER ROTATION SLIDER LOGIC
    // ==========================================
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;
    let slideTimer;

    function renderSlide(index) {
        if(slides.length === 0) return;
        slides.forEach(s => s.classList.remove('active'));
        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    function startAutoRotation() {
        slideTimer = setInterval(() => renderSlide(currentSlide + 1), 4000);
    }

    if(nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            clearInterval(slideTimer);
            renderSlide(currentSlide + 1);
            startAutoRotation();
        });

        prevBtn.addEventListener('click', () => {
            clearInterval(slideTimer);
            renderSlide(currentSlide - 1);
            startAutoRotation();
        });
        startAutoRotation();
    }

    // ==========================================
    // 3. SHOPPING CART ENGINE CORE
    // ==========================================
    function updateCartUI() {
        cartBtn.innerText = `My Cart (${cart.length})`;

        if (cart.length === 0) {
            cartItemsList.innerHTML = `<p class="empty-msg">Your cart is empty.</p>`;
            cartTotalAmount.innerText = '#0';
            return;
        }

        cartItemsList.innerHTML = '';
        let runningTotal = 0;

        cart.forEach(item => {
            const row = document.createElement('div');
            row.className = 'cart-item-row';
            row.innerHTML = `
                <span>${item.name}</span>
                <strong>${item.priceText}</strong>
            `;
            cartItemsList.appendChild(row);
            
            const cleanPrice = parseInt(item.priceText.replace(/[#,]/g, ''), 10) || 0;
            runningTotal += cleanPrice;
        });

        cartTotalAmount.innerText = `#${runningTotal.toLocaleString()}`;
    }

    function handleAddToCart(e) {
        if (e.target.classList.contains('add-btn')) {
            const card = e.target.closest('.card');
            const name = card.querySelector('h3').innerText;
            const priceText = card.querySelector('.price').innerText;

            cart.push({ name, priceText });
            updateCartUI();

            const originalText = e.target.innerText;
            e.target.innerText = "Added to Bag! ✅";
            e.target.style.background = "#2ecc71";
            setTimeout(() => {
                e.target.innerText = originalText;
                e.target.style.background = "";
            }, 800);
        }
    }

    // Capture click events globally on all available grids
    shopProductsGrid.addEventListener('click', handleAddToCart);
    accessoriesProductsGrid.addEventListener('click', handleAddToCart);
    gadgetsProductsGrid.addEventListener('click', handleAddToCart);
    vehiclesProductsGrid.addEventListener('click', handleAddToCart);

    // Modal popup state triggers
    cartBtn.addEventListener('click', () => cartModal.classList.remove('hidden'));
    closeModalBtn.addEventListener('click', () => cartModal.classList.add('hidden'));
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) cartModal.classList.add('hidden');
    });

    clearCartBtn.addEventListener('click', () => {
        cart = [];
        updateCartUI();
    });

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert("Your bag is empty!");
            return;
        }
        alert("Thank you for your purchase!");
        cart = [];
        updateCartUI();
        cartModal.classList.add('hidden');
    });

    // ==========================================
    // 4. INVENTORY STOCK MANAGEMENT CONTROLLER
    // ==========================================
    addProductForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const category = document.getElementById('prod-category').value;
        const nameInput = document.getElementById('prod-name').value.toUpperCase();
        const priceInput = document.getElementById('prod-price').value;
        const imgInput = document.getElementById('prod-img').value;

        const newCard = document.createElement('div');
        newCard.className = 'card';
        newCard.innerHTML = `
            <div class="img-wrapper" style="background-color: #eef2f7;">
                <img src="${imgInput}" alt="${nameInput}">
            </div>
            <h3>${nameInput}</h3>
            <p class="price">#${parseInt(priceInput.replace(/,/g, ''), 10).toLocaleString()}</p>
            <button class="add-btn">Add to Bag 🛍️</button>
        `;

        if (category === 'clothing') {
            shopProductsGrid.appendChild(newCard);
            alert(`${nameInput} uploaded to Clothing Section!`);
            shopTabBtn.click();
        } else if (category === 'accessories') {
            accessoriesProductsGrid.appendChild(newCard);
            alert(`${nameInput} uploaded to Accessories Section!`);
            accessoriesTabBtn.click();
        } else if (category === 'gadgets') {
            gadgetsProductsGrid.appendChild(newCard);
            alert(`${nameInput} uploaded to Gadgets Section!`);
            gadgetsTabBtn.click();
        } else if (category === 'vehicles') {
            vehiclesProductsGrid.appendChild(newCard);
            alert(`${nameInput} uploaded to Vehicles Section!`);
            vehiclesTabBtn.click();
        }

        addProductForm.reset();
    });
});
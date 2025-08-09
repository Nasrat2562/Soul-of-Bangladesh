document.addEventListener('DOMContentLoaded', function() {
    // Sample product data for jute products
    const products = [
        {
            id: 1,
            name: "জুট শপিং ব্যাগ",
            description: "বড় আকারের জুট শপিং ব্যাগ, পরিবেশ বান্ধব",
            price: 450,
            image: "https://tse4.mm.bing.net/th/id/OIP.H2Sfo-6npXaz1iOcBtenqAHaHa?pid=Api&P=0&h=180",
            category: "bags",
            badge: "বেস্টসেলার"
        },
        {
            id: 2,
            name: "জুট ওয়াল হ্যাংগিং",
            description: "ঘর সাজানোর জন্য জুটের ওয়াল হ্যাংগিং",
            price: 650,
            image: "http://www.therugrepublic.in/cdn/shop/files/LAYSTALL.jpg?v=1714476080",
            category: "home"
        },
        {
            id: 3,
            name: "জুট জুয়েলারী বক্স",
            description: "জুটের তৈরি জুয়েলারী সংরক্ষণের বক্স",
            price: 550,
            image: "https://tse3.mm.bing.net/th/id/OIP.GLLBcSdiEyDmXMpoldyAugHaEK?pid=Api&P=0&h=180",
            category: "fashion"
        },
        {
            id: 4,
            name: "জুট পোট",
            description: "গাছ লাগানোর জন্য জুট পোট",
            price: 350,
            image: "https://marquisanddawe.co.uk/cdn/shop/files/JutePlantPotWithWhiteStripes-1.jpg?v=1717151921",
            category: "crafts"
        },
        {
            id: 5,
            name: "জুট ফোল্ডার",
            description: "অফিস ব্যবহারের জন্য জুট ফোল্ডার",
            price: 750,
            image: "https://5.imimg.com/data5/ANDROID/Default/2021/12/UM/NY/UG/79792602/product-jpeg-1000x1000.jpg",
            category: "bags",
            badge: "নতুন"
        },
        {
            id: 6,
            name: "জুট পেন হোল্ডার",
            description: "জুটের তৈরি পেন হোল্ডার",
            price: 250,
            image: "https://tse3.mm.bing.net/th/id/OIP.Cs0-uQM64YXtn6VS4rDS4wHaHa?pid=Api&P=0&h=180",
            category: "home"
        }
        
    ];

    // DOM Elements
    const productGrid = document.querySelector('.product-grid');
    const checkoutModal = document.getElementById('checkoutModal');
    const closeModal = document.querySelector('.close-modal');
    const orderItems = document.getElementById('orderItems');
    const orderTotal = document.getElementById('orderTotal');
    const orderForm = document.getElementById('orderForm');
    const cartIcon = document.getElementById('cart-icon');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    // Cart and Wishlist
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

    // Initialize Google Translate
    function initializeGoogleTranslate() {
        const elementsToSkip = [
            '.logo h1', '.logo p', '.product-price', 
            '.product-badge', '.section-title', '.footer-bottom p',
            '.cart-count', '.wishlist-count', '.nav-icon-link img',
            '.wishlist-icon', '.mobile-menu-toggle img'
        ];
        
        elementsToSkip.forEach(selector => {
            document.querySelectorAll(selector).forEach(el => {
                el.classList.add('notranslate');
            });
        });

        const observer = new MutationObserver(() => {
            if (document.documentElement.lang !== 'bn') {
                document.querySelectorAll('body, body *').forEach(el => {
                    el.style.fontFamily = "'Hind Siliguri', sans-serif";
                });
            }
            updateCartCount();
            updateWishlistCount();
        });

        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class']
        });
    }

    // Mobile Menu Toggle
    mobileMenuToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        mainNav.classList.toggle('active');
    });

    document.addEventListener('click', function(e) {
        if (!mainNav.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            mainNav.classList.remove('active');
        }
    });

    // Render products with image-based wishlist
    function renderProducts(productsToRender = products) {
        productGrid.innerHTML = '';
        productsToRender.forEach(product => {
            const isWishlisted = wishlist.includes(product.id);
            
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            
            let badgeHTML = '';
            if (product.badge) {
                badgeHTML = `<span class="product-badge notranslate">${product.badge}</span>`;
            }
            
            productCard.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                    ${badgeHTML}
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <span class="product-price notranslate">${product.price} টাকা</span>
                    <div class="product-actions">
                        <button class="add-to-cart" data-id="${product.id}">কার্টে যোগ করুন</button>
                        <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}">
                            <img src="${isWishlisted ? '../images/wishlist_filled.png' : '../images/wishlist_icon.png'}" 
                                 alt="Wishlist" 
                                 class="wishlist-icon notranslate">
                        </button>
                    </div>
                </div>
            `;
            productGrid.appendChild(productCard);
        });

        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', addToCart);
        });

        document.querySelectorAll('.wishlist-btn').forEach(button => {
            button.addEventListener('click', toggleWishlist);
        });
    }

    // Toggle wishlist with image update - FIXED VERSION
    function toggleWishlist(e) {
        const productId = parseInt(e.currentTarget.getAttribute('data-id'));
        const index = wishlist.indexOf(productId);
        const wishlistBtn = e.currentTarget;
        const wishlistImg = wishlistBtn.querySelector('.wishlist-icon'); // Fixed class name

        if (index === -1) {
            wishlist.push(productId);
            wishlistBtn.classList.add('active');
            wishlistImg.src = '../images/wishlist_filled.png'; // Ensure consistent naming
        } else {
            wishlist.splice(index, 1);
            wishlistBtn.classList.remove('active');
            wishlistImg.src = '../images/wishlist_icon.png'; // Ensure consistent naming
        }
        
        // Animation
        wishlistImg.classList.add('pulse');
        setTimeout(() => {
            wishlistImg.classList.remove('pulse');
        }, 500);
        
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        updateWishlistCount(); // This will update the navbar count
    }

    // Add to cart function
    function addToCart(e) {
        const productId = parseInt(e.target.getAttribute('data-id'));
        const product = products.find(p => p.id === productId);
        
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        
        const button = e.target;
        button.textContent = 'যোগ করা হয়েছে ✓';
        button.style.backgroundColor = '#124212';
        
        setTimeout(() => {
            button.textContent = 'কার্টে যোগ করুন';
            button.style.backgroundColor = '#1a5d1a';
        }, 1500);
        
        updateCartCount();
        
        const cartImg = document.querySelector('#cart-icon img');
        cartImg.classList.add('animate');
        setTimeout(() => {
            cartImg.classList.remove('animate');
        }, 1000);
    }

    // Filter products by category
    function filterProducts(category) {
        const filteredProducts = category === 'all' 
            ? products 
            : products.filter(product => product.category === category);
        
        renderProducts(filteredProducts);
        
        // Update active state of filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === category);
        });
    }

    // Setup category filters
    function setupCategoryFilters() {
        // Category cards click event
        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', function() {
                const category = this.dataset.category;
                filterProducts(category);
                
                // Scroll to products section
                document.querySelector('.featured-products').scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
        
        // Filter buttons click event
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const category = this.dataset.category;
                filterProducts(category);
            });
        });
    }

    // Add to cart function
    function addToCart(e) {
        const productId = parseInt(e.target.getAttribute('data-id'));
        const product = products.find(p => p.id === productId);
        
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }
        
        // Save to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Animation feedback
        const button = e.target;
        button.textContent = 'যোগ করা হয়েছে ✓';
        button.style.backgroundColor = '#124212';
        
        setTimeout(() => {
            button.textContent = 'কার্টে যোগ করুন';
            button.style.backgroundColor = '#1a5d1a';
        }, 1500);
        
        updateCartCount();
        
        // Add to cart animation
        const cartIcon = document.querySelector('.fa-shopping-bag');
        cartIcon.classList.add('animate');
        setTimeout(() => {
            cartIcon.classList.remove('animate');
        }, 1000);
    }

    // Remove from cart function
    function removeFromCart(e) {
        const index = parseInt(e.target.closest('.remove-item').getAttribute('data-index'));
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        openCheckoutModal(); // Refresh the modal
    }

    // Update cart count in header
    function updateCartCount() {
        const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
        const cartCountElement = document.querySelector('.cart-count');
        
        cartCountElement.textContent = cartCount;
        cartCountElement.style.display = cartCount > 0 ? 'flex' : 'none';
    }

 // Update wishlist count in header - ENHANCED VERSION
    function updateWishlistCount() {
        const wishlistCount = wishlist.length;
        const wishlistCountElement = document.querySelector('.wishlist-count');
        const wishlistIcon = document.querySelector('.nav-icon-link img[alt="Wishlist"]');
        
        // Update count
        wishlistCountElement.textContent = wishlistCount;
        wishlistCountElement.style.display = wishlistCount > 0 ? 'flex' : 'none';
        
        // Update icon state in navbar if exists
        if (wishlistIcon) {
            wishlistIcon.src = wishlistCount > 0 
                ? '../images/wishlist_filled.png' 
                : '../images/wishlist_icon.png';
        }
    }

    // Open checkout modal
    function openCheckoutModal() {
        if (cart.length === 0) {
            alert('আপনার কার্টে কোন পণ্য নেই। প্রথমে কিছু পণ্য কার্টে যোগ করুন।');
            return;
        }
        
        // Update order summary
        orderItems.innerHTML = '';
        let total = 0;
        
        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const orderItem = document.createElement('div');
            orderItem.className = 'order-item';
            orderItem.innerHTML = `
                <div class="item-info">
                    <span>${item.name} (${item.quantity}x)</span>
                    <span class="notranslate">${itemTotal} টাকা</span>
                </div>
                <button class="remove-item" data-index="${index}">
                    <i class="fas fa-times notranslate"></i>
                </button>
            `;
            orderItems.appendChild(orderItem);
        });
        
        // Add event listeners to remove buttons
        document.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', removeFromCart);
        });
        
        orderTotal.textContent = `${total} টাকা`;
        checkoutModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    // Close checkout modal
    function closeCheckoutModal() {
        checkoutModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

   // Handle form submission
function handleOrderSubmit(e) {
    e.preventDefault();
    
    // Form validation
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const payment = document.getElementById('payment').value;
    
    if (!name || !phone || !address || !payment) {
        alert('দয়া করে সকল তথ্য সঠিকভাবে পূরণ করুন');
        return;
    }
    
    // Prepare cart data
    const cartData = {
        items: cart.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity
        })),
        total: cart.reduce((total, item) => total + (item.price * item.quantity), 0)
    };
    
    // Set hidden input value
    document.getElementById('cartItemsInput').value = JSON.stringify(cartData);
    
    // Submit form
    orderForm.submit();
    
    // Clear cart (will persist until page reload)
    localStorage.removeItem('cart');
}
    // Event listeners
    cartIcon.addEventListener('click', function(e) {
        e.preventDefault();
        openCheckoutModal();
    });
    
    closeModal.addEventListener('click', closeCheckoutModal);
    window.addEventListener('click', (e) => {
        if (e.target === checkoutModal) {
            closeCheckoutModal();
        }
    });
    orderForm.addEventListener('submit', handleOrderSubmit);

    // Initialize
    initializeGoogleTranslate();
    setupCategoryFilters();
    renderProducts();
    updateCartCount();
    updateWishlistCount();
});
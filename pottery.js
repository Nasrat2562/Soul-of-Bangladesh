document.addEventListener('DOMContentLoaded', function() {
    // Sample product data for pottery and terracotta crafts
    const products = [
        {
            id: 1,
            name: "মাটির ফুলদানি",
            description: "হাতে তৈরি টেরাকোটা ফুলদানি",
            price: 1200,
            image: "https://assets.pbimgs.com/pbimgs/rk/images/dp/wcm/202405/1540/weathered-handcrafted-terracotta-vases-l.jpg",
            category: "home-decor",
            badge: "বেস্টসেলার"
        },
        {
            id: 2,
            name: "মাটির সরা",
            description: "ঐতিহ্যবাহী মাটির সরা",
            price: 850,
            image: "https://m.media-amazon.com/images/I/6146MtYSokL._AC_SL1500_.jpg",
            category: "kitchenware"
        },
        {
            id: 3,
            name: "মাটির টেবিল",
            description: "আধুনিক ডিজাইনের মাটির টেবিল",
            price: 4500,
            image: "https://thumbs.dreamstime.com/b/beautiful-clay-table-gold-metal-elements-beautiful-clay-table-gold-metal-elements-high-end-clay-table-exquisite-338124849.jpg",
            category: "furniture",
            badge: "নতুন"
        },
        {
            id: 4,
            name: "মাটির প্রদীপ",
            description: "সুন্দর মাটির প্রদীপ",
            price: 350,
            image: "https://thumbs.dreamstime.com/b/diya-earthen-oil-lamp-lit-flame-diwali-celebration-india-deepabali-kali-puja-celebrated-across-india-as-259287482.jpg",
            category: "home-decor"
        },
        {
            id: 5,
            name: "মাটির চায়ের সেট",
            description: "৬ পিস মাটির চায়ের সেট",
            price: 1800,
            image: "https://www.umiteasets.com/cdn/shop/products/XZ22028_05_1200x1200.jpg?v=1652925127",
            category: "kitchenware"
        },
        {
            id: 6,
            name: "মাটির গাছের টব",
            description: "বড় সাইজের মাটির টব",
            price: 950,
            image: "https://i.pinimg.com/originals/4c/56/7d/4c567d32fbbf9e929ff22a6af1c643ec.jpg",
            category: "garden"
        },
        {
            id: 7,
            name: "মাটির দেয়াল সাজ",
            description: "সুন্দর নকশার মাটির দেয়াল সাজ",
            price: 2200,
            image: "https://i.pinimg.com/originals/17/8e/02/178e02e20264378114f69e5d5b978160.jpg",
            category: "home-decor",
            badge: "প্রিমিয়াম"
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
    const wishlistIcon = document.getElementById('wishlist-icon');
    const mainNav = document.querySelector('.main-nav');
    const wishlistModal = document.getElementById('wishlistModal');
    const closeWishlist = document.querySelector('.close-wishlist');
    const wishlistItems = document.getElementById('wishlistItems');
    const emptyWishlist = document.getElementById('emptyWishlist');

    // Cart and Wishlist
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

    // Initialize Google Translate
    function initializeGoogleTranslate() {
        const elementsToSkip = [
            '.logo h1', '.logo p', '.product-price', 
            '.product-badge', '.section-title', '.footer-bottom p',
            '.cart-count', '.wishlist-count', '.nav-icon-link img'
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



function renderProducts(productsToRender = products) {
    productGrid.innerHTML = '';
    productsToRender.forEach(product => {
        const isWishlisted = wishlist.some(item => item.id === product.id);
        
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        let badgeHTML = '';
        if (product.badge) {
            badgeHTML = `<span class="product-badge notranslate">${product.badge}</span>`;
        }
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${badgeHTML}
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <span class="product-price notranslate">${product.price} টাকা</span>
                <div class="product-actions">
                    <button class="add-to-cart" data-id="${product.id}">কার্টে যোগ করুন</button>
                    <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        `;
        productGrid.appendChild(productCard);
    });

    // Add event listeners
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', addToCart);
    });

    document.querySelectorAll('.wishlist-btn').forEach(button => {
        button.addEventListener('click', toggleWishlist);
    });
}

    // Toggle wishlist
    function toggleWishlist(e) {
        const productId = parseInt(e.currentTarget.getAttribute('data-id'));
        const product = products.find(p => p.id === productId);
        const index = wishlist.findIndex(item => item.id === productId);
        
        if (index === -1) {
            // Add to wishlist
            wishlist.push(product);
            showNotification(`${product.name} উইশলিস্টে যোগ করা হয়েছে`);
        } else {
            // Remove from wishlist
            wishlist.splice(index, 1);
            showNotification(`${product.name} উইশলিস্ট থেকে সরানো হয়েছে`);
        }
        
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        updateWishlistCount();
        renderProducts(); // Refresh products to update button states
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
        button.style.backgroundColor = '#5d4037';
        
        setTimeout(() => {
            button.textContent = 'কার্টে যোগ করুন';
            button.style.backgroundColor = '#8d6e63';
        }, 1500);
        
        updateCartCount();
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

    // Update wishlist count in header
    function updateWishlistCount() {
        const wishlistCount = wishlist.length;
        const wishlistCountElement = document.querySelector('.wishlist-count');
        
        wishlistCountElement.textContent = wishlistCount;
        wishlistCountElement.style.display = wishlistCount > 0 ? 'flex' : 'none';
    }

    // Show notification
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.position = 'fixed';
        notification.style.bottom = '20px';
        notification.style.right = '20px';
        notification.style.backgroundColor = '#8d6e63';
        notification.style.color = 'white';
        notification.style.padding = '15px 20px';
        notification.style.borderRadius = '5px';
        notification.style.zIndex = '3000';
        notification.style.boxShadow = '0 3px 10px rgba(0,0,0,0.2)';
        notification.style.animation = 'fadeIn 0.3s, fadeOut 0.3s 2.7s';
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Open checkout modal
    function openCheckoutModal() {
        if (cart.length === 0) {
            showNotification('আপনার কার্টে কোন পণ্য নেই');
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

    // Open wishlist modal
    function openWishlistModal() {
        if (wishlist.length === 0) {
            showNotification('আপনার উইশলিস্টে কোন পণ্য নেই');
            return;
        }
        
        wishlistItems.innerHTML = '';
        emptyWishlist.style.display = 'none';
        
        wishlist.forEach(product => {
            const wishlistItem = document.createElement('div');
            wishlistItem.className = 'wishlist-item';
            wishlistItem.innerHTML = `
                <div class="wishlist-item-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="wishlist-item-info">
                    <h4>${product.name}</h4>
                    <div class="wishlist-item-price">${product.price} টাকা</div>
                </div>
                <div class="wishlist-item-actions">
                    <button class="add-to-cart" data-id="${product.id}">কার্টে যোগ করুন</button>
                    <button class="remove-from-wishlist" data-id="${product.id}">অপসারণ</button>
                </div>
            `;
            wishlistItems.appendChild(wishlistItem);
        });
        
        // Add event listeners
        document.querySelectorAll('#wishlistItems .add-to-cart').forEach(button => {
            button.addEventListener('click', function(e) {
                addToCart(e);
                closeWishlistModal();
            });
        });
        
        document.querySelectorAll('#wishlistItems .remove-from-wishlist').forEach(button => {
            button.addEventListener('click', function(e) {
                const productId = parseInt(e.target.getAttribute('data-id'));
                const index = wishlist.findIndex(item => item.id === productId);
                
                if (index > -1) {
                    const productName = wishlist[index].name;
                    wishlist.splice(index, 1);
                    localStorage.setItem('wishlist', JSON.stringify(wishlist));
                    updateWishlistCount();
                    showNotification(`${productName} উইশলিস্ট থেকে সরানো হয়েছে`);
                    openWishlistModal(); // Refresh the modal
                }
            });
        });
        
        wishlistModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    // Close wishlist modal
    function closeWishlistModal() {
        wishlistModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Initialize event listeners
    function initializeEventListeners() {
        // Cart icon click
        cartIcon.addEventListener('click', function(e) {
            e.preventDefault();
            openCheckoutModal();
        });

        // Wishlist icon click - FIXED
        wishlistIcon.addEventListener('click', function(e) {
            e.preventDefault();
            openWishlistModal();
        });

        // Modal close buttons
        closeModal.addEventListener('click', closeCheckoutModal);
        closeWishlist.addEventListener('click', closeWishlistModal);

        // Close modals when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === checkoutModal) closeCheckoutModal();
            if (e.target === wishlistModal) closeWishlistModal();
        });

        // Form submission
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('অর্ডার সফলভাবে সম্পন্ন হয়েছে! ধন্যবাদ।');
            cart = [];
            localStorage.removeItem('cart');
            updateCartCount();
            closeCheckoutModal();
        });
    }

    // Initialize everything
    initializeGoogleTranslate();
    setupCategoryFilters();
    renderProducts();
    updateCartCount();
    updateWishlistCount();
    initializeEventListeners();
});
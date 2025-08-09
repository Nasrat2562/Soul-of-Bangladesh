document.addEventListener('DOMContentLoaded', function() {
    // Sample product data
    const products = [
        {
            id: 1,
            title: "জামদানি শাড়ি - নীল",
            category: "jamdani",
            price: 4500,
            oldPrice: 5500,
            image: "https://www.globaltimes.cn/Portals/0/attachment/2022/2022-08-31/63c9f24b-cae8-4173-8da5-3e03e6995ab4.jpeg",
            badge: "বেস্টসেলার"
        },
        {
            id: 2,
            title: "তসর শাড়ি - লাল",
            category: "tussar",
            price: 3800,
            oldPrice: 4500,
            image: "https://5.imimg.com/data5/ANDROID/Default/2022/12/XP/HQ/FE/162601734/product-jpeg-1000x1000.jpg",
            badge: "নতুন"
        },
        {
            id: 3,
            title: "কটন শাড়ি - সাদা",
            category: "cotton",
            price: 2500,
            oldPrice: 3000,
            image: "https://www.loomfolks.com/wp-content/uploads/2020/06/Formal-_-Charming-Blackish-Brown-Tussar-Staple-Saree-with-Giccha-Pallu.jpg"
        },
        {
            id: 4,
            title: "সিল্ক শাড়ি - গোলাপী",
            category: "silk",
            price: 6500,
            oldPrice: 7500,
            image: "https://www.zeenatstyle.com/wp-content/uploads/2011/10/Anushka-Shetty-Chennai-Silk-Saree-Advertisement.jpg",
            badge: "বিশেষ"
        }
    ];

    
    // DOM Elements
    const productGrid = document.querySelector('.product-grid');
    const cartIcon = document.getElementById('cart-icon');
    const wishlistIcon = document.getElementById('wishlist-icon');
    const cartCount = document.querySelector('.cart-count');
    const wishlistCount = document.querySelector('.wishlist-count');
    const checkoutModal = document.getElementById('checkoutModal');
    const wishlistModal = document.getElementById('wishlistModal');
    const closeModal = document.querySelector('.close-modal');
    const closeWishlist = document.querySelector('.close-wishlist');
    const orderForm = document.getElementById('orderForm');
    const paymentMethod = document.getElementById('payment');
    const paymentDetails = document.getElementById('payment-details');

    // State
    let cart = [];
    let wishlist = [];

    // Initialize the app
    function init() {
        renderProducts(products);
        setupEventListeners();
        loadFromLocalStorage();
        updateCartCount();
        updateWishlistCount();
        
        // Set min delivery date (tomorrow)
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        document.getElementById('delivery_date').min = tomorrow.toISOString().split('T')[0];
    }

    // Set up event listeners
    function setupEventListeners() {
        // Cart and wishlist icons
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            openCheckoutModal();
        });

        wishlistIcon.addEventListener('click', (e) => {
            e.preventDefault();
            openWishlistModal();
        });

        // Modal close buttons
        closeModal.addEventListener('click', closeCheckoutModal);
        closeWishlist.addEventListener('click', closeWishlistModal);

        // Payment method change
        paymentMethod.addEventListener('change', function() {
            if (this.value === 'cash') {
                paymentDetails.style.display = 'none';
            } else {
                paymentDetails.style.display = 'block';
                updatePaymentLabels(this.value);
            }
        });

        // Form submission
        orderForm.addEventListener('submit', submitOrder);

        // Close modals when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === checkoutModal) closeCheckoutModal();
            if (e.target === wishlistModal) closeWishlistModal();
        });
    }

    function updatePaymentLabels(method) {
        let numberLabel, pinLabel;
        
        switch(method) {
            case 'bkash':
                numberLabel = 'বিকাশ নম্বর';
                pinLabel = 'বিকাশ পিন';
                break;
            case 'nagad':
                numberLabel = 'নগদ নম্বর';
                pinLabel = 'নগদ পিন';
                break;
            case 'card':
                numberLabel = 'কার্ড নম্বর';
                pinLabel = 'CVV';
                break;
            default:
                numberLabel = 'নম্বর';
                pinLabel = 'পিন';
        }
        
        document.getElementById('payment-number-label').textContent = numberLabel;
        document.getElementById('payment-pin-label').textContent = pinLabel;
    }

    // Render products to the grid
    function renderProducts() {
        productGrid.innerHTML = '';
        
        products.forEach(product => {
            const isInWishlist = wishlist.some(item => item.id === product.id);
            
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.title}" class="product-image">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <div class="product-info">
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-price">
                        ${product.price} টাকা
                        ${product.oldPrice ? `<span class="product-old-price">${product.oldPrice} টাকা</span>` : ''}
                    </div>
                    <div class="product-actions">
                        <button class="add-to-cart" data-id="${product.id}">কার্টে যোগ করুন</button>
                        <button class="add-to-wishlist ${isInWishlist ? 'active' : ''}" data-id="${product.id}">
                            <i class="fas fa-heart"></i>
                        </button>
                    </div>
                </div>
            `;
            
            productGrid.appendChild(productCard);
        });

        // Add event listeners to the new buttons
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => addToCart(e.target.dataset.id));
        });

        document.querySelectorAll('.add-to-wishlist').forEach(button => {
            button.addEventListener('click', (e) => toggleWishlist(e.target.closest('button').dataset.id));
        });
    }

    // Add product to cart
    function addToCart(productId) {
        const product = products.find(p => p.id == productId);
        
        if (product) {
            const existingItem = cart.find(item => item.id == productId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    ...product,
                    quantity: 1
                });
            }
            
            updateCartCount();
            saveToLocalStorage();
            showNotification(`${product.title} কার্টে যোগ করা হয়েছে`);
        }
    }

    // Toggle product in wishlist
    function toggleWishlist(productId) {
        const product = products.find(p => p.id == productId);
        const button = document.querySelector(`.add-to-wishlist[data-id="${productId}"]`);
        
        if (product) {
            const index = wishlist.findIndex(item => item.id == productId);
            
            if (index > -1) {
                wishlist.splice(index, 1);
                button.classList.remove('active');
                showNotification(`${product.title} উইশলিস্ট থেকে সরানো হয়েছে`);
            } else {
                wishlist.push(product);
                button.classList.add('active');
                showNotification(`${product.title} উইশলিস্টে যোগ করা হয়েছে`);
            }
            
            updateWishlistCount();
            saveToLocalStorage();
        }
    }

    // Update cart count display
    function updateCartCount() {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
    }

    // Update wishlist count display
    function updateWishlistCount() {
        wishlistCount.textContent = wishlist.length;
    }

    // Show a notification
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background-color: #8e44ad;
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            z-index: 3000;
            box-shadow: 0 3px 10px rgba(0,0,0,0.2);
            animation: fadeIn 0.3s, fadeOut 0.3s 2.7s;
        `;
        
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
        
        renderOrderSummary();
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
        renderWishlistItems();
        wishlistModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    // Close wishlist modal
    function closeWishlistModal() {
        wishlistModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Render order summary in checkout modal
    function renderOrderSummary() {
        const orderItemsEl = document.getElementById('orderItems');
        orderItemsEl.innerHTML = '';
        
        let total = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const orderItem = document.createElement('div');
            orderItem.className = 'order-item';
            orderItem.innerHTML = `
                <span>${item.title} (${item.quantity}x)</span>
                <span>${itemTotal} টাকা</span>
            `;
            
            orderItemsEl.appendChild(orderItem);
        });
        
        document.getElementById('orderTotal').textContent = `${total} টাকা`;
        document.getElementById('cartItemsInput').value = JSON.stringify({ items: cart });
    }

    // Render wishlist items in wishlist modal
    function renderWishlistItems() {
        const wishlistItemsEl = document.getElementById('wishlistItems');
        wishlistItemsEl.innerHTML = '';
        
        if (wishlist.length === 0) {
            document.getElementById('emptyWishlist').style.display = 'block';
            return;
        }
        
        document.getElementById('emptyWishlist').style.display = 'none';
        
        wishlist.forEach(item => {
            const wishlistItem = document.createElement('div');
            wishlistItem.className = 'wishlist-item';
            wishlistItem.innerHTML = `
                <img src="${item.image}" alt="${item.title}">
                <div class="wishlist-item-info">
                    <h4 class="wishlist-item-title">${item.title}</h4>
                    <div class="wishlist-item-price">${item.price} টাকা</div>
                    <button class="add-to-cart" data-id="${item.id}">কার্টে যোগ করুন</button>
                    <button class="remove-from-wishlist" data-id="${item.id}">অপসারণ</button>
                </div>
            `;
            
            wishlistItemsEl.appendChild(wishlistItem);
        });
        
        // Add event listeners
        document.querySelectorAll('.wishlist-item .add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                addToCart(e.target.dataset.id);
                e.target.textContent = 'যোগ করা হয়েছে!';
                setTimeout(() => {
                    e.target.textContent = 'কার্টে যোগ করুন';
                }, 2000);
            });
        });
        
        document.querySelectorAll('.remove-from-wishlist').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = e.target.dataset.id;
                const index = wishlist.findIndex(item => item.id == productId);
                
                if (index > -1) {
                    const productTitle = wishlist[index].title;
                    wishlist.splice(index, 1);
                    saveToLocalStorage();
                    updateWishlistCount();
                    renderWishlistItems();
                    
                    // Update product grid button
                    const gridButton = document.querySelector(`.add-to-wishlist[data-id="${productId}"]`);
                    if (gridButton) gridButton.classList.remove('active');
                    
                    showNotification(`${productTitle} উইশলিস্ট থেকে সরানো হয়েছে`);
                }
            });
        });
    }

    // Submit order
    function submitOrder(e) {
        e.preventDefault();
        
        // Validate form
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const address = document.getElementById('address').value.trim();
        const paymentMethodValue = paymentMethod.value;
        
        if (!name || !phone || !address || !paymentMethodValue) {
            showNotification('দয়া করে সমস্ত প্রয়োজনীয় তথ্য প্রদান করুন');
            return;
        }
        
        // Validate phone number (Bangladeshi format)
        if (!/^01[3-9]\d{8}$/.test(phone)) {
            showNotification('বৈধ ফোন নম্বর প্রদান করুন (11 ডিজিট, 01 দিয়ে শুরু)');
            return;
        }
        
        // Validate payment details if not cash
        if (paymentMethodValue !== 'cash') {
            const paymentNumber = document.getElementById('payment_number').value.trim();
            const paymentPin = document.getElementById('payment_pin').value.trim();
            
            if (!paymentNumber || !paymentPin) {
                showNotification('দয়া করে পেমেন্টের সব তথ্য প্রদান করুন');
                return;
            }
        }
        
        // Prepare form data
        const formData = new FormData(orderForm);
        
        // Submit via AJAX
        fetch('sharee_order.php', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (!response.ok) throw new Error('Network response was not ok');
            return response.text();
        })
        .then(html => {
            // Show success page
            document.open();
            document.write(html);
            document.close();
            
            // Clear cart if submission is successful
            cart = [];
            saveToLocalStorage();
            updateCartCount();
        })
        .catch(error => {
            console.error('Error:', error);
            showNotification('অর্ডার জমা দেওয়ার সময় ত্রুটি হয়েছে');
        });
    }

    // Storage handling
    function saveToLocalStorage() {
        try {
            localStorage.setItem('sharee_cart', JSON.stringify(cart));
            localStorage.setItem('sharee_wishlist', JSON.stringify(wishlist));
        } catch (e) {
            console.error("Failed to save to localStorage:", e);
        }
    }

    function loadFromLocalStorage() {
        try {
            const savedCart = localStorage.getItem('sharee_cart');
            const savedWishlist = localStorage.getItem('sharee_wishlist');
            
            cart = savedCart ? JSON.parse(savedCart) : [];
            wishlist = savedWishlist ? JSON.parse(savedWishlist) : [];
        } catch (e) {
            console.error("Failed to load from localStorage:", e);
            cart = [];
            wishlist = [];
        }
    }

    // Initialize the app
    init();
});
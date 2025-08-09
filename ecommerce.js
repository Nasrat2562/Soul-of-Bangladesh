// Sample product data
const products = [
    {
        id: 1,
        title: "হলুদ গুঁড়া",
        category: "গুঁড়া মসলা",
        price: 120,
        image: "https://www.naatigrains.com/image/cache/catalog/naatigrains-products/NG121/pure-turmeric-powder-hand-processed-solar-dried-stone-order-now-grinded-by-naati-grains-1000x1000.jpg",
        description: "প্রিমিয়াম কোয়ালিটি হলুদ গুঁড়া, সরাসরি কৃষকের কাছ থেকে। আমাদের হলুদ গুঁড়া সম্পূর্ণ প্রাকৃতিক এবং রাসায়নিক মুক্ত। এটি আপনার রান্নার স্বাদ এবং রং বৃদ্ধি করবে।",
        section: "powder"
    },
    {
        id: 2,
        title: "মরিচ গুঁড়া",
        category: "গুঁড়া মসলা",
        price: 150,
        image: "https://www.jessicagavin.com/wp-content/uploads/2019/04/chili-powder-1-1200.jpg",
        description: "তাজা মরিচ থেকে তৈরি গুঁড়া, মাঝারি ঝাল। এই মরিচ গুঁড়া সম্পূর্ণ প্রাকৃতিকভাবে শুকানো এবং গুঁড়ো করা হয়েছে। আপনার রান্নায় একটু বিশেষ ঝাল যোগ করুন।",
        section: "powder"
    },
    {
        id: 3,
        title: "জিরা গুঁড়া",
        category: "গুঁড়া মসলা",
        price: 180,
        image: "https://www.terraearthfood.com/cdn/shop/products/TerraCuminPowder_1_1024x1024.jpg?v=1626012510",
        description: "উচ্চ মানের জিরা গুঁড়া, সুগন্ধযুক্ত। আমাদের জিরা গুঁড়া সম্পূর্ণ বিশুদ্ধ এবং কোন মিশ্রণ নেই। এটি আপনার রান্নার স্বাদকে নতুন মাত্রা দেবে।",
        section: "powder"
    },
    {
        id: 4,
        title: "ধনে গুঁড়া",
        category: "গুঁড়া মসলা",
        price: 130,
        image: "https://tse4.mm.bing.net/th/id/OIP.UNmBG4W4cJ7dMA1O_0hjAwHaE8?pid=Api&P=0&h=180",
        description: "তাজা ধনে থেকে তৈরি গুঁড়া, রান্নার স্বাদ বৃদ্ধি করে। এই ধনে গুঁড়া সম্পূর্ণ প্রাকৃতিক এবং স্বাস্থ্যকর। এটি আপনার রান্নায় এক অনন্য স্বাদ যোগ করবে।",
        section: "powder"
    },
    {
        id: 5,
        title: "গরম মসলা প্যাকেজ",
        category: "মসলা প্যাকেজ",
        price: 300,
        image: "https://tiimg.tistatic.com/fp/1/008/310/dried-and-pure-fine-ground-garam-masala-pack-of-100-gram--871.jpg",
        description: "১৫ ধরনের মসলার বিশেষ মিশ্রণ, বাংলাদেশি রেসিপির জন্য। এই গরম মসলা প্যাকেজে রয়েছে দারুচিনি, লবঙ্গ, এলাচ, জায়ফল এবং আরও অনেক কিছু। আপনার রান্নাকে করুন সুস্বাদু।",
        section: "packages"
    },
    {
        id: 6,
        title: "অর্গানিক আদা গুঁড়া",
        category: "অর্গানিক",
        price: 200,
        image: "https://tse1.mm.bing.net/th/id/OIP.VAG8DDQN9o_glxTJdlqcGAHaF4?pid=Api&P=0&h=180",
        description: "রাসায়নিক মুক্ত আদা থেকে তৈরি গুঁড়া, স্বাস্থ্যকর। আমাদের অর্গানিক আদা গুঁড়া সম্পূর্ণ প্রাকৃতিক উপায়ে উৎপাদিত। এটি আপনার রান্না এবং স্বাস্থ্য উভয়ের জন্যই উপকারী।",
        section: "organic"
    },
    {
        id: 7,
        title: "সম্পূর্ণ এলাচ",
        category: "সম্পূর্ণ মসলা",
        price: 250,
        image: "https://5.imimg.com/data5/SELLER/Default/2024/7/437856262/LG/RI/WO/110697380/whole-cardamom-1000x1000.jpg",
        description: "উচ্চ মানের সম্পূর্ণ এলাচ, সুগন্ধযুক্ত। এই এলাচ সরাসরি কৃষকের কাছ থেকে সংগ্রহ করা হয়েছে। এটি আপনার রান্না এবং চায়ের স্বাদ বৃদ্ধি করবে।",
        section: "whole"
    },
    {
        id: 8,
        title: "বিশেষ অফার প্যাকেজ",
        category: "অফার",
        price: 500,
        image: "https://tse4.mm.bing.net/th/id/OIP.cUnjhgoCTKrPY_VHnjmFsAHaHa?pid=Api&P=0&h=180",
        description: "৫টি জনপ্রিয় মসলার বিশেষ কম্বো অফার। এই প্যাকেজে আপনি পাচ্ছেন হলুদ, মরিচ, জিরা, ধনে এবং গরম মসলা একসাথে বিশেষ মূল্যে।",
        section: "offers"
    }
];
// Cart and wishlist data
let cart = [];
let wishlist = [];

// DOM elements
const productGrid = document.getElementById('productGrid');
const cartSidebar = document.getElementById('cartSidebar');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const cartToggle = document.getElementById('cartToggle');
const closeCart = document.getElementById('closeCart');

const wishlistSidebar = document.getElementById('wishlistSidebar');
const wishlistItems = document.getElementById('wishlistItems');
const wishlistCount = document.getElementById('wishlistCount');
const wishlistToggle = document.getElementById('wishlistToggle');
const closeWishlist = document.getElementById('closeWishlist');

const paymentForm = document.getElementById('paymentForm');
const checkoutBtn = document.getElementById('checkoutBtn');
const closePayment = document.getElementById('closePayment');
const paymentFormElement = document.getElementById('paymentDetailsForm');

const toast = document.getElementById('toast');
const productModal = document.getElementById('productModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.querySelector('.close-modal');

const navLinks = document.querySelectorAll('.main-nav a');
const featureBoxes = document.querySelectorAll('.feature-box');
const shopNowBtn = document.getElementById('shopNowBtn');

// Load products
function loadProducts(filteredProducts = products) {
    productGrid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">${product.price}৳</div>
                <div class="product-actions">
                    <button class="add-to-cart" data-id="${product.id}">কার্টে যোগ করুন</button>
                    <button class="add-to-wishlist" data-id="${product.id}"><i class="far fa-heart"></i></button>
                </div>
            </div>
        `;
        
        productGrid.appendChild(productCard);
        
        // Add click event to product card to show details
        productCard.addEventListener('click', (e) => {
            if (!e.target.closest('.add-to-cart') && !e.target.closest('.add-to-wishlist')) {
                showProductModal(product);
            }
        });
    });
    
    // Add event listeners to buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', addToCart);
    });
    
    document.querySelectorAll('.add-to-wishlist').forEach(button => {
        button.addEventListener('click', addToWishlist);
    });
}

// Show product modal
function showProductModal(product) {
    modalBody.innerHTML = `
        <div class="modal-img">
            <img src="${product.image}" alt="${product.title}">
        </div>
        <div class="modal-details">
            <span class="modal-category">${product.category}</span>
            <h2 class="modal-title">${product.title}</h2>
            <div class="modal-price">${product.price}৳</div>
            <p class="modal-description">${product.description}</p>
            
            <div class="modal-quantity">
                <button class="quantity-btn minus" data-id="${product.id}">-</button>
                <input type="text" class="quantity-input" value="1" readonly>
                <button class="quantity-btn plus" data-id="${product.id}">+</button>
            </div>
            
            <div class="modal-actions">
                <button class="btn add-to-cart-modal" data-id="${product.id}">কার্টে যোগ করুন</button>
                <button class="btn add-to-wishlist-modal" data-id="${product.id}">উইশলিস্টে যোগ করুন</button>
            </div>
        </div>
    `;
    
    productModal.style.display = 'block';
}

// Cart functions
function addToCart(e) {
    const productId = parseInt(e.target.getAttribute('data-id'));
    const product = products.find(p => p.id === productId);
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCart();
    showToast(`${product.title} কার্টে যোগ করা হয়েছে`);
}

function updateCart() {
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-img">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${item.price}৳ x ${item.quantity} = ${item.price * item.quantity}৳</div>
                <div class="cart-item-actions">
                    <button class="remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    cartTotal.textContent = `${total}৳`;
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Add to wishlist function
function addToWishlist(e) {
    e.stopPropagation();
    const productId = parseInt(e.target.closest('button').getAttribute('data-id'));
    const product = products.find(p => p.id === productId);
    
    const existingItem = wishlist.find(item => item.id === productId);
    
    if (!existingItem) {
        wishlist.push(product);
        updateWishlist();
        showToast(`${product.title} উইশলিস্টে যোগ করা হয়েছে`);
    } else {
        showToast(`${product.title} ইতিমধ্যেই আপনার উইশলিস্টে আছে`);
    }
}

// Update cart UI
function updateCart() {
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        cartItem.innerHTML = `
            <div class="cart-item-img">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${item.price}৳ x ${item.quantity} = ${item.price * item.quantity}৳</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn minus" data-id="${item.id}">-</button>
                    <input type="text" class="quantity-input" value="${item.quantity}" readonly>
                    <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    <button class="remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    cartTotal.textContent = `${total}৳`;
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Add event listeners to quantity buttons
    document.querySelectorAll('.minus').forEach(button => {
        button.addEventListener('click', decreaseQuantity);
    });
    
    document.querySelectorAll('.plus').forEach(button => {
        button.addEventListener('click', increaseQuantity);
    });
    
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', removeFromCart);
    });
}

// Update wishlist UI
function updateWishlist() {
    wishlistItems.innerHTML = '';
    
    wishlist.forEach(item => {
        const wishlistItem = document.createElement('div');
        wishlistItem.className = 'cart-item';
        
        wishlistItem.innerHTML = `
            <div class="cart-item-img">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${item.price}৳</div>
                <div class="cart-item-quantity">
                    <button class="add-to-cart-from-wishlist" data-id="${item.id}">কার্টে যোগ করুন</button>
                    <button class="remove-from-wishlist" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `;
        
        wishlistItems.appendChild(wishlistItem);
    });
    
    wishlistCount.textContent = wishlist.length;
    
    // Add event listeners to wishlist buttons
    document.querySelectorAll('.add-to-cart-from-wishlist').forEach(button => {
        button.addEventListener('click', addToCartFromWishlist);
    });
    
    document.querySelectorAll('.remove-from-wishlist').forEach(button => {
        button.addEventListener('click', removeFromWishlist);
    });
}

// Quantity functions
function decreaseQuantity(e) {
    const productId = parseInt(e.target.getAttribute('data-id'));
    const item = cart.find(item => item.id === productId);
    
    if (item.quantity > 1) {
        item.quantity -= 1;
    } else {
        cart = cart.filter(item => item.id !== productId);
    }
    
    updateCart();
}

function increaseQuantity(e) {
    const productId = parseInt(e.target.getAttribute('data-id'));
    const item = cart.find(item => item.id === productId);
    
    item.quantity += 1;
    updateCart();
}

function removeFromCart(e) {
    const productId = parseInt(e.target.closest('button').getAttribute('data-id'));
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function addToCartFromWishlist(e) {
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
    
    updateCart();
    showToast(`${product.title} কার্টে যোগ করা হয়েছে`);
}

function removeFromWishlist(e) {
    const productId = parseInt(e.target.closest('button').getAttribute('data-id'));
    wishlist = wishlist.filter(item => item.id !== productId);
    updateWishlist();
}

// Toggle cart sidebar
cartToggle.addEventListener('click', (e) => {
    e.preventDefault();
    cartSidebar.classList.add('open');
});

closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
});

// Toggle wishlist sidebar
wishlistToggle.addEventListener('click', (e) => {
    e.preventDefault();
    wishlistSidebar.classList.add('open');
});

closeWishlist.addEventListener('click', () => {
    wishlistSidebar.classList.remove('open');
});

// Checkout button
checkoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (cart.length > 0) {
        cartSidebar.classList.remove('open');
        paymentForm.classList.add('open');
    } else {
        showToast('আপনার কার্টে কোনো পণ্য নেই');
    }
});

// Close payment form
closePayment.addEventListener('click', () => {
    paymentForm.classList.remove('open');
});

// Submit payment form
paymentFormElement.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Here you would typically send the order to your backend
    // For this example, we'll just show a success message
    showToast('আপনার অর্ডার সফলভাবে প্লেস করা হয়েছে! ধন্যবাদ');
    
    // Reset cart and close forms
    cart = [];
    updateCart();
    paymentForm.classList.remove('open');
    paymentFormElement.reset();
});

// Close product modal
closeModal.addEventListener('click', () => {
    productModal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === productModal) {
        productModal.style.display = 'none';
    }
});

// Show toast notification
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}



// Navigation functionality
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all links
        navLinks.forEach(navLink => {
            navLink.classList.remove('active');
        });
        
        // Add active class to clicked link
        link.classList.add('active');
        
        const section = link.getAttribute('data-section');
        
        if (section === 'home') {
            // Scroll to top
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        } else {
            // Filter products by section
            const filteredProducts = products.filter(product => product.section === section);
            loadProducts(filteredProducts);
            
            // Scroll to products section
            document.querySelector('.products').scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Feature boxes functionality
featureBoxes.forEach(box => {
    box.addEventListener('click', () => {
        const section = box.getAttribute('data-section');
        
        // Filter products by section
        const filteredProducts = products.filter(product => product.section === section);
        loadProducts(filteredProducts);
        
        // Scroll to products section
        document.querySelector('.products').scrollIntoView({
            behavior: 'smooth'
        });
        
        // Update active nav link
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === section) {
                link.classList.add('active');
            }
        });
    });
});

// Shop now button
shopNowBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Scroll to products section
    document.querySelector('.products').scrollIntoView({
        behavior: 'smooth'
    });
});

// In script.js, update the googleTranslateElementInit function
function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'bn',
        includedLanguages: 'en,hi,ar,fr,es,de,ja,ko,pt,ru,zh-CN',
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
        autoDisplay: false
    }, 'google_translate_element');
    
    // Add listener for language changes
    const googleTranslateScript = document.querySelector('script[src*="translate.google.com"]');
    googleTranslateScript.onload = function() {
        if (window.google && window.google.translate) {
            window.google.translate.TranslateElement.OnComplete({
                newLanguage: 'bn' // Default language
            });
            
            // Listen for language changes
            window.google.translate.TranslateElement.OnComplete = function(data) {
                document.documentElement.lang = data.newLanguage;
                // You might want to store this in localStorage for persistence
                localStorage.setItem('selectedLanguage', data.newLanguage);
            };
        }
    };
}
// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    googleTranslateElementInit();
});
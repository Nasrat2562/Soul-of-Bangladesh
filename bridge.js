document.addEventListener('DOMContentLoaded', function() {
    // ভাষা টগল ফাংশন
    let currentLang = 'bn'; // ডিফল্ট বাংলা
    
    const languageToggle = document.getElementById('language-toggle');
    const languageDropdown = document.getElementById('language-dropdown');
    const currentLangElement = document.getElementById('current-lang');
    
    // ভাষা পরিবর্তন ইভেন্ট
    languageToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        languageDropdown.classList.toggle('hidden');
    });
    
    // ড্রপডাউনের বাইরে ক্লিক করলে বন্ধ হবে
    document.addEventListener('click', function() {
        languageDropdown.classList.add('hidden');
    });
    
    // ভাষা পরিবর্তনের অপশন
    document.querySelectorAll('#language-dropdown a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const lang = this.getAttribute('data-lang');
            if (lang !== currentLang) {
                currentLang = lang;
                currentLangElement.textContent = lang === 'bn' ? 'EN' : 'BN';
                changeLanguage(lang);
                languageDropdown.classList.add('hidden');
                
                // ডিরেকশন সেট করুন
                document.body.dir = lang === 'bn' ? 'rtl' : 'ltr';
            }
        });
    });
    
    // ভাষা পরিবর্তন ফাংশন
    function changeLanguage(lang) {
        // টেক্সট এলিমেন্ট আপডেট করুন
        Object.keys(translations[lang]).forEach(key => {
            const elements = document.querySelectorAll(`[id="${key}"]`);
            elements.forEach(el => {
                if (key === 'copyright') {
                    el.innerHTML = translations[lang][key];
                } else {
                    el.textContent = translations[lang][key];
                }
            });
        });
        
        // সেতু ডেটা রিলোড করুন
        loadBridges(lang);
    }
    
    // সেতু ডেটা লোড করুন
    function loadBridges(lang) {
        fetch(`/api/bridges/${lang}`)
            .then(response => response.json())
            .then(bridges => {
                const container = document.getElementById('bridges-container');
                container.innerHTML = '';
                
                bridges.forEach(bridge => {
                    const bridgeCard = document.createElement('div');
                    bridgeCard.className = 'bridge-card bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all';
                    bridgeCard.innerHTML = `
                        <img src="/images/${bridge.image}" alt="${bridge.name}" class="w-full h-48 object-cover">
                        <div class="p-6">
                            <h3 class="text-xl font-bold text-gray-800 mb-2">${bridge.name}</h3>
                            <div class="flex items-center text-gray-600 mb-3">
                                <i class="fas fa-map-marker-alt mr-2"></i>
                                <span>${bridge.location}</span>
                            </div>
                            <div class="flex justify-between text-sm text-gray-500 mb-4">
                                <span><i class="fas fa-ruler-combined mr-1"></i> ${bridge.length}</span>
                                <span><i class="fas fa-calendar-alt mr-1"></i> ${bridge.completed}</span>
                                <span><i class="fas fa-bridge mr-1"></i> ${bridge.type}</span>
                            </div>
                            <p class="text-gray-700 mb-4">${bridge.description}</p>
                            <button class="text-indigo-600 font-medium hover:text-indigo-800 transition-colors">
                                ${lang === 'bn' ? 'আরও জানুন' : 'Learn more'} <i class="fas fa-arrow-right ml-1"></i>
                            </button>
                        </div>
                    `;
                    container.appendChild(bridgeCard);
                });
            })
            .catch(error => console.error('সেতু ডেটা লোড করতে সমস্যা:', error));
    }
    
    // প্রাথমিক সেতু ডেটা লোড করুন
    loadBridges(currentLang);
    
    // মোবাইল মেনু টগল
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuButton.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
    });
    
    // ব্যাক টু টপ বাটন
    const backToTopButton = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.remove('opacity-0', 'invisible');
            backToTopButton.classList.add('opacity-100', 'visible');
        } else {
            backToTopButton.classList.remove('opacity-100', 'visible');
            backToTopButton.classList.add('opacity-0', 'invisible');
        }
    });
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // কাউন্টিং অ্যানিমেশন
    const animateCount = () => {
        const countElements = document.querySelectorAll('.animate-count');
        
        countElements.forEach(element => {
            const target = parseInt(element.getAttribute('data-target'));
            const duration = 2000;
            const stepTime = 30;
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    clearInterval(timer);
                    current = target;
                }
                element.textContent = Math.floor(current);
            }, stepTime);
        });
    };
    
    // ইন্টারসেকশন অবজারভার ফর কাউন্টিং অ্যানিমেশন
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCount();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.animate-count').forEach(el => {
        observer.observe(el.parentElement);
    });
    
    // স্মুথ স্ক্রোল ফর নেভিগেশন লিংকস
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // মোবাইল মেনু বন্ধ করুন যদি খোলা থাকে
                if (!mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    });
});
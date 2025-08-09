document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    mobileMenuButton.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('mobile-menu-open');
    });

    // Database simulation - in a real application, this would come from a backend API
const festivalsData = [
        {
            id: 1,
            name: "পহেলা বৈশাখ",
            description: "১৪ই এপ্রিলে পালিত বাংলা নববর্ষ রঙিন শোভাযাত্রা, সঙ্গীত এবং ঐতিহ্যবাহী খাবারের সাথে।",
            image: "https://www.bd-journal.com/assets/news_photos/2024/04/14/image-266335-1713042652bdjournal.jpg",
            date: "১৪ই এপ্রিল"
        },
        {
            id: 2,
            name: "ঈদ-উল-ফিতর",
            description: "রমজানের শেষে পালিত, নামাজ, ভোজ এবং দান করার মাধ্যমে উদযাপন করা হয়।",
            image: "https://banglatv.tv/wp-content/uploads/2020/05/ctz-eid-5.jpg",
            date: "পরিবর্তনশীল (ইসলামিক ক্যালেন্ডার)"
        },
        {
            id: 3,
            name: "দুর্গা পূজা",
            description: "বাংলাদেশের বৃহত্তম হিন্দু উৎসব, দেবী দুর্গার অশুভের উপর বিজয় উদযাপন করে।",
            image: "https://tse3.mm.bing.net/th?id=OIP.hbbcfRriENtaGOXTQq45kgHaDX&pid=Api&P=0&h=180",
            date: "সেপ্টেম্বর/অক্টোবর"
        },
        {
            id: 4,
            name: "বিজয় দিবস",
            description: "১৯৭১ সালের মুক্তিযুদ্ধে পাকিস্তানের উপর বাংলাদেশের বিজয়ের স্মরণে ১৬ই ডিসেম্বর পালিত হয়।",
            image: "https://insaf24.net/wp-content/uploads/2020/12/79373659_2426152187513137_5046061392788979712_o-2048x778.jpg",
            date: "১৬ই ডিসেম্বর"
        },
        {
            id: 5,
            name: "আন্তর্জাতিক মাতৃভাষা দিবস",
            description: "১৯৫২ সালের ভাষা শহীদদের সম্মাননা যারা বাংলা ভাষায় কথা বলার অধিকারের জন্য লড়াই করেছিলেন।",
            image: "https://asset.kalerkantho.com/public/news_images/2025/02/22/1740235759-25c6dbdbba5de3cf3a868960cb0a923c.jpg",
            date: "২১শে ফেব্রুয়ারি"
        },
        {
            id: 6,
            name: "নবান্ন",
            description: "নতুন ধানের ফসল উদযাপনের ফসলি উৎসব ঐতিহ্যবাহী নৃত্য এবং খাবারের সাথে।",
            image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh3fyy5KgS9qjhnWQKOls3mZFQq0qwhtS_RweurPq4uobYpiqFbqxKPPreeoxS059nxV_YJM7-T3Z-P8NgDqsdVx0k3qSS0JQNb6rSWZmbU_fTPcr3oAstk6KglZMwsT-z4k64fcm20WkxPHqjSjvYApkljXHDocRV8USeIQ-HDpwXAzUSN31RGYW3P4A/w640-h425/%E0%A6%A8%E0%A6%AC%E0%A6%BE%E0%A6%A8%E0%A7%8D%E0%A6%A8-%E0%A6%89%E0%A7%8E%E0%A6%B8%E0%A6%AC-%E0%A6%95%E0%A6%96%E0%A6%A8-%E0%A6%B9%E0%A6%AF%E0%A6%BC-2.jpg",
            date: "নভেম্বর"
        },
        {
            id: 7,
            name: "বিশ্ব ইজতেমা",
            description: "হজ্জের পর দ্বিতীয় বৃহত্তম মুসলিম সমাবেশ, ঢাকার নিকটে বার্ষিকভাবে অনুষ্ঠিত হয়।",
            image: "https://images.ajkerpatrika.com/original_images/b6afd1a40b2cd6eb2f17ef962ac70d28-63cc9e531a687.jpg",
            date: "জানুয়ারি/ফেব্রুয়ারি"
        }
    ];

    const foodsData = [
        {
            id: 1,
            name: "বিরিয়ানি",
            description: "সুগন্ধি চাল দিয়ে রান্না করা মাংস (মুরগি, গরু বা খাসি), মসলা এবং আলু সহ।",
            image: "https://static.wixstatic.com/media/91e241_b44aab0c38364d05b4d66a563af1aa6b~mv2.jpg/v1/fill/w_864,h_576,al_c,lg_1,q_85/91e241_b44aab0c38364d05b4d66a563af1aa6b~mv2.jpg",
            ingredients: "বাসমতি চাল, মাংস, দই, পেঁয়াজ, রসুন, আদা, মসলা"
        },
        {
            id: 2,
            name: "ইলিশ মাছের ঝোল",
            description: "সরিষার সসে বা হলুদ ও মরিচ দিয়ে প্রস্তুত বাংলাদেশের জাতীয় মাছ।",
            image: "https://i.ytimg.com/vi/RAkmwggMygQ/maxresdefault.jpg",
            ingredients: "ইলিশ মাছ, সরিষার পেস্ট, হলুদ, কাঁচা মরিচ, সরিষার তেল"
        },
        {
            id: 3,
            name: "পান্তা ভাত",
            description: "গাঁজানো ভাত লবণ, পেঁয়াজ এবং মরিচের সাথে পরিবেশন করা, পহেলা বৈশাখের জন্য ঐতিহ্যবাহী।",
            image: "https://cdn.dhakapost.com/media/imgAll/BG/2022March/rice-1-20220330125644.jpg",
            ingredients: "বাসি ভাত, পানি, লবণ, পেঁয়াজ, কাঁচা মরিচ"
        },
        {
            id: 4,
            name: "ফুচকা",
            description: "জনপ্রিয় রাস্তার খাবার - ক্রিস্পি ফাঁপা পুরি তেঁতুলের পানি, ছোলা এবং আলুর পুর দিয়ে ভরা।",
            image: "http://rannaghor.org/wp-content/uploads/2023/06/Untitled-design-64-1-1.webp",
            ingredients: "তেঁতুল, ছোলা, আলু, মরিচ গুঁড়ো"
        },
        {
            id: 5,
            name: "ভাপা পিঠা",
            description: "স্টিমড রাইস কেক সাধারণত নারকেল বা গুড় দিয়ে স্টাফ করা হয়, শীতকালীন ঐতিহ্যবাহী খাবার।",
            image: "https://cdx.dhakamail.com/media/images/2023January/vapa1-20230114150203.jpg",
            ingredients: "চালের গুঁড়া, নারকেল, গুড়, লবণ"
        },
        {
            id: 6,
            name: "মোরগ পোলাও",
            description: "সুগন্ধি চাল দিয়ে রান্না করা মুরগি, মসলা এবং কিসমিস দিয়ে সাজানো।",
            image: "https://bengali.cdn.zeenews.com/bengali/sites/default/files/2022/10/27/394329-nanna-miyar-morog-polao.png",
            ingredients: "বাসমতি চাল, মুরগি, ঘি, পেঁয়াজ, মসলা, কিসমিস"
        }
    ];

    const artisansData = [
        {
            id: 1,
            name: "জামদানি শাড়ি",
            description: "বিশ্ব-বিখ্যাত সূক্ষ্ম মসলিন কাপড় হাতে বোনা জটিল নকশা সহ।",
            image: "https://3.bp.blogspot.com/-nMYWiV90n_g/WPdYR0SmdlI/AAAAAAAAEg4/QU1vDZnDoRcTskwdmY8kJxq4zhzRmg6cACLcB/s1600/Jamdani-bridal-saree.jpg",
            origin: "ঢাকা"
        },
        {
            id: 2,
            name: "নকশি কাঁথা",
            description: "হাতে সেলাই করা কুইল্ট যা জটিল নকশা সহ পুরানো শাড়ি দিয়ে তৈরি।",
            image: "https://i.ytimg.com/vi/cnsb68syHs4/maxresdefault.jpg",
            origin: "জামালপুর"
        },
        {
            id: 3,
            name: "শীতল পাটি",
            description: "মুর্তা ঘাস দিয়ে হাতে বোনা মাদুর যা গ্রীষ্মে শীতলতা প্রদান করে।",
            image: "https://basiramart.com/frd-data/img/product/2023/05/_17_frd_1683563762.jpg",
            origin: "সিলেট"
        },
        {
            id: 4,
            name: "মাটির পাত্র",
            description: "প্রাচীন কুমোরের ঐতিহ্যবাহী মাটির পাত্র এবং মূর্তি।",
            image: "https://www.canvasmagazine.com.bd/wp-content/uploads/2021/07/mrith-silpo-into.jpg",
            origin: "কুমিল্লা"
        },
        {
            id: 5,
            name: "বাঁশের শিল্প",
            description: "বাঁশ দিয়ে তৈরি কারুশিল্প যেমন ঝুড়ি, আসবাবপত্র এবং সজ্জা আইটেম।",
            image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjLLrg-kD7MwBBNejx7-g4f0c9DPOt6xbTeRDzw0XQf-b-mInlIJABBhX43NstVnREgAaweeuGfQoFmzBMgnYtjt-ywZC8lMcmdfwsF9b7bBlLbQrlH_kKfGvPIy8EedWmNmMVIqekPFnpcmuUNQWJgWN6S5PlS3aR5Xb-AQOcX2kSjKUKADKRbHDdyQrk2/w1200-h630-p-k-no-nu/Handicraft%20of%20Manipur.jpg",
            origin: "চট্টগ্রাম"
        },
        {
            id: 6,
            name: "চামড়ার পণ্য",
            description: "উচ্চ মানের চামড়ার তৈরি জুতা, ব্যাগ এবং অন্যান্য আইটেম।",
            image: "https://www.shokalshondha.com/wp-content/uploads/2024/09/Leather-products-2.jpg",
            origin: "ঢাকা"
        }
    ];

    // Load festivals
    const festivalContainer = document.getElementById('festival-container');
    festivalsData.forEach((festival, index) => {
        const festivalItem = document.createElement('div');
        festivalItem.className = `festival-item bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition duration-300`;
        festivalItem.innerHTML = `
            <img src="${festival.image}" alt="${festival.name}" class="w-full h-48 object-cover">
            <div class="p-6">
                <h3 class="text-xl font-bold text-gray-800 mb-2">${festival.name}</h3>
                <p class="text-gray-600 mb-2"><strong>তারিখ:</strong> ${festival.date}</p>
                <p class="text-gray-600">${festival.description}</p>
            </div>
        `;
        festivalContainer.appendChild(festivalItem);
        
        // Add animation with delay
        setTimeout(() => {
            festivalItem.classList.add('festival-item-visible');
        }, 100 * index);
    });

    // Load foods
    const foodContainer = document.getElementById('food-container');
    foodsData.forEach(food => {
        const foodItem = document.createElement('div');
        foodItem.className = 'food-card bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition duration-300 h-96';
        foodItem.innerHTML = `
            <div class="food-inner">
                <div class="food-front">
                    <img src="${food.image}" alt="${food.name}" class="w-full h-48 object-cover">
                    <div class="p-6">
                        <h3 class="text-xl font-bold text-gray-800 mb-2">${food.name}</h3>
                        <p class="text-gray-600">${food.description}</p>
                    </div>
                </div>
                <div class="food-back bg-green-100 p-6 flex flex-col justify-center h-full">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">${food.name}</h3>
                    <p class="text-gray-700 mb-2"><strong>উপাদান:</strong></p>
                    <p class="text-gray-600">${food.ingredients}</p>
                </div>
            </div>
        `;
        foodContainer.appendChild(foodItem);
    });

    // Load artisans
    const artisanContainer = document.getElementById('artisan-container');
    artisansData.forEach(artisan => {
        const artisanItem = document.createElement('div');
        artisanItem.className = 'artisan-card bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition duration-300';
        artisanItem.innerHTML = `
            <img src="${artisan.image}" alt="${artisan.name}" class="w-full h-48 object-cover">
            <div class="p-6">
                <h3 class="text-xl font-bold text-gray-800 mb-2">${artisan.name}</h3>
                <p class="text-gray-600 mb-2"><strong>উৎপত্তি:</strong> ${artisan.origin}</p>
                <p class="text-gray-600">${artisan.description}</p>
            </div>
        `;
        artisanContainer.appendChild(artisanItem);
    });

    // ===== Form submission event =====
   // In culture.js, replace the form submission code with:
const form = document.getElementById('cultureForm');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const formData = new FormData(form);
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    interest: formData.get('interest'),
    message: formData.get('message')
  };

  try {
    // Test if this reaches your server
    console.log('Submitting:', data);
    
    const response = await fetch('http://localhost:3000/submit-culture-form', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!response.ok) throw new Error('Server error');
    
    const result = await response.json();
    console.log('Success:', result);
    alert('Form submitted successfully!');
    form.reset();
  } catch (error) {
    console.error('Error:', error);
    alert('Error submitting form. Please check console for details.');
  }
});
});


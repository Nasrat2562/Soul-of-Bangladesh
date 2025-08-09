
// festival.js - Complete Implementation

// ======================
// INITIALIZATION
// ======================
document.addEventListener('DOMContentLoaded', function() {
    console.log('Festival Explorer initialized');
    
    // Initialize components
    initGoogleTranslate();
    loadAllContent();
    setupEventListeners();
    setupNotificationPermission();
});

// Festival Data
const festivalData = [
    // Religious Festivals
    {
        id: 'eid-ul-fitr',
        name: 'Eid-ul-Fitr',
        category: 'religious',
        image: 'https://tse3.mm.bing.net/th/id/OIP.nzXAOf7spTK_j3jE8kvlQAHaEK?pid=Api&P=0&h=180',
        description: 'Eid-ul-Fitr is one of the most significant religious festivals for Muslims worldwide, marking the end of Ramadan, the Islamic holy month of fasting. In Bangladesh, the festival is celebrated with great enthusiasm and religious fervor.',
        date: '2025-06-27',
        location: 'Nationwide',
        traditions: 'Special prayers, feasting, giving charity, wearing new clothes'
    },
    {
        id: 'eid-ul-adha',
        name: 'Eid-ul-Adha',
        category: 'religious',
        image: 'https://tse2.mm.bing.net/th/id/OIP.DYyJsj4b-yWMflm_i2wlhgHaFj?pid=Api&P=0&h=180',
        description: 'Also known as the "Festival of Sacrifice", Eid-ul-Adha commemorates the willingness of Ibrahim to sacrifice his son as an act of obedience to God.',
        date: '2025-06-27',
        location: 'Nationwide',
        traditions: 'Animal sacrifice, prayers, charity, family gatherings'
    },
    {
        id: 'durga-puja',
        name: 'Durga Puja',
        category: 'religious',
        image: 'https://tse3.mm.bing.net/th/id/OIP.6akjzWcmtFVllFjca_kvxQHaE8?pid=Api&P=0&h=180',
        description: 'The biggest religious festival of the Hindu community in Bangladesh, celebrating the victory of Goddess Durga over the buffalo demon Mahishasura.',
        date: '2025-10-20',
        location: 'Nationwide (especially Dhaka, Chittagong)',
        traditions: 'Pandal decorations, idol immersion, cultural programs'
    },
    {
        id: 'buddha-purnima',
        name: 'Buddha Purnima',
        category: 'religious',
        image: 'https://tse1.mm.bing.net/th/id/OIP.-PE39A-rQ6byYE_81TRkIQHaEK?pid=Api&P=0&h=180',
        description: 'Celebrates the birth, enlightenment, and death of Gautama Buddha, observed by the Buddhist community.',
        date: '2025-05-05',
        location: 'Nationwide (especially Chittagong Hill Tracts)',
        traditions: 'Prayers, meditation, lantern festivals'
    },
    
    // Cultural Festivals
    {
        id: 'pohela-boishakh',
        name: 'Pohela Boishakh',
        category: 'cultural',
        image: 'https://observervoice.com/wp-content/uploads/2023/04/Pohela-Boishakh.jpg',
        description: 'Bengali New Year celebration that occurs on the first day of the Bengali calendar (usually April 14).',
        date: '2025-04-14',
        location: 'Nationwide (especially Ramna Park, Dhaka)',
        traditions: 'Mangal Shobhajatra, panta bhat, traditional attire'
    },
    {
        id: 'nabanna-utsab',
        name: 'Nabanna Utsab',
        category: 'cultural',
        image: 'https://tse4.mm.bing.net/th/id/OIP.YHtysjKEZjxOvxM4YDyGNQHaE8?pid=Api&P=0&h=180',
        description: 'Harvest festival celebrating the new yield of crops, especially rice.',
        date: '2025-11-15',
        location: 'Rural areas nationwide',
        traditions: 'Traditional food, folk music, agricultural fairs'
    },
    {
        id: 'lalon-mela',
        name: 'Lalon Mela',
        category: 'cultural',
        image: 'https://tse1.mm.bing.net/th/id/OIP.pl7hNf3QCMPdh8LSPvgo0wHaEK?pid=Api&P=0&h=180',
        description: 'Annual fair commemorating the birth anniversary of Lalon Shah, the famous Bengali mystic bard.',
        date: '2025-10-17',
        location: 'Kushtia',
        traditions: 'Baul music, spiritual discussions, cultural programs'
    },
    
    // National Festivals
    {
        id: 'independence-day',
        name: 'Independence Day',
        category: 'national',
        image: 'https://dailyasianage.com/library/1711392018_5.jpg',
        description: 'Commemorates the country\'s declaration of independence from Pakistan in 1971.',
        date: '2025-03-26',
        location: 'Nationwide',
        traditions: 'Flag hoisting, parades, cultural programs'
    },
    // Seasonal Festivals
    {
        id: 'pahela-falgun',
        name: 'Pahela Falgun',
        category: 'seasonal',
        image: 'https://tse1.mm.bing.net/th/id/OIP.tSXqN-pTKYYMKOrOn88ZXQHaE7?pid=Api&P=0&h=180',
        description: 'Celebrates the first day of spring in the Bengali calendar.',
        date: '2023-02-13',
        location: 'Nationwide (especially Dhaka University)',
        traditions: 'Yellow attire, music, poetry recitation'
    },
    {
        id: 'barsha-utsab',
        name: 'Barsha Utsab',
        category: 'seasonal',
        image: 'https://tse4.mm.bing.net/th/id/OIP.1-q46iCIDh5yJUvBdM-P3wHaE8?pid=Api&P=0&h=180',
        description: 'Monsoon festival celebrating the rainy season.',
        date: '2023-07-15',
        location: 'Nationwide',
        traditions: 'Boat races, monsoon-themed cultural programs'
    },
    {
        id: 'nobanno',
        name: 'Nobanno Festival',
        category: 'seasonal',
        image: 'https://tse3.mm.bing.net/th/id/OIP.8wIEqgWf7ev-PZeVf4vFGwHaER?pid=Api&P=0&h=180',
        description: 'Traditional harvest festival celebrated after the winter rice harvest.',
        date: '2023-11-20',
        location: 'Rural areas nationwide',
        traditions: 'New rice dishes, folk music, agricultural fairs'
    }
];

// Upcoming Events Data
const upcomingEvents = [
    {
        name: 'Eid-ul-Adha',
        date: '2025-06-27',
        description: 'Festival of Sacrifice - nationwide celebrations'
    },
    {
        name: 'Durga Puja',
        date: '2025-10-20',
        description: 'Major Hindu festival with elaborate pandals'
    },
    {
        name: 'Victory Day',
        date: '2025-12-16',
        description: 'Celebrating Bangladesh\'s victory in 1971'
    },
    {
        name: 'Christmas',
        date: '2025-12-25',
        description: 'Celebrated by Christian community nationwide'
    }
];

// ======================
// CORE FUNCTIONS
// ======================
function loadAllContent() {
    loadFestivals();
    loadUpcomingEvents();
}

function loadFestivals() {
    const container = document.getElementById('festival-container');
    if (!container) {
        console.error('Festival container not found');
        return;
    }

    // Clear existing content
    container.innerHTML = '';

    // Add festival cards
    festivalData.forEach(festival => {
        const card = createFestivalCard(festival);
        container.appendChild(card);
    });

    console.log(`Loaded ${festivalData.length} festivals`);
}

function createFestivalCard(festival) {
    const card = document.createElement('div');
    card.className = 'festival-card';
    card.setAttribute('data-category', festival.category);
    
    card.innerHTML = `
        <div class="festival-image" style="background-image: url('${festival.image}')"></div>
        <div class="festival-info">
            <h3>${festival.name}</h3>
            <p>${festival.description.substring(0, 100)}...</p>
            <p class="festival-date"><i class="far fa-calendar-alt"></i> ${formatDate(festival.date)}</p>
            <button class="details-btn" data-festival-id="${festival.id}">View Details</button>
        </div>
    `;
    
    return card;
}

function loadUpcomingEvents() {
    const container = document.getElementById('upcoming-events');
    if (!container) return;

    container.innerHTML = '';

    upcomingEvents.forEach(event => {
        const eventItem = createEventItem(event);
        container.appendChild(eventItem);
    });
}

function createEventItem(event) {
    const eventDate = new Date(event.date);
    const eventItem = document.createElement('div');
    eventItem.className = 'event-item';
    
    eventItem.innerHTML = `
        <div class="event-date">
            <span class="day">${eventDate.getDate()}</span>
            <span class="month">${eventDate.toLocaleString('default', { month: 'short' })}</span>
        </div>
        <div class="event-info">
            <h3>${event.name}</h3>
            <p>${event.description}</p>
            <button class="event-btn" data-event-name="${event.name.toLowerCase().replace(/\s+/g, '-')}">More Info</button>
        </div>
    `;
    
    return eventItem;
}

// ======================
// UTILITY FUNCTIONS
// ======================
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function openModal(festivalId) {
    const festival = festivalData.find(f => f.id === festivalId);
    if (!festival) return;

    const modal = document.getElementById('festival-modal');
    const modalBody = document.getElementById('modal-body');
    
    modalBody.innerHTML = `
        <h2>${festival.name}</h2>
        <p class="festival-category">${formatCategory(festival.category)} Festival</p>
        <div class="modal-image-container">
            <div class="modal-image" style="background-image: url('${festival.image}')"></div>
        </div>
        <div class="modal-details">
            <p><strong>Date:</strong> ${formatDate(festival.date)}</p>
            <p><strong>Location:</strong> ${festival.location}</p>
            <p><strong>Traditions:</strong> ${festival.traditions}</p>
            <p class="modal-description">${festival.description}</p>
            <div class="modal-actions">
                <button class="modal-reminder" data-festival-id="${festival.id}">
                    <i class="far fa-bell"></i> Set Reminder
                </button>
                <button class="modal-close">
                    <i class="fas fa-times"></i> Close
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('festival-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function formatCategory(category) {
    return category.charAt(0).toUpperCase() + category.slice(1);
}

// ======================
// EVENT HANDLERS
// ======================
function setupEventListeners() {
    // Explore button
    document.getElementById('explore-btn')?.addEventListener('click', () => {
        document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
    });

    // Check reminders button
    document.getElementById('check-reminders-btn')?.addEventListener('click', checkReminderNotifications);

    // Modal close
    document.addEventListener('click', (event) => {
        if (event.target.closest('.modal-close') || event.target === document.getElementById('festival-modal')) {
            closeModal();
        }
    });

    // Festival card buttons (using event delegation)
    document.addEventListener('click', (event) => {
        // Details buttons
        if (event.target.closest('.details-btn')) {
            const festivalId = event.target.closest('.details-btn').dataset.festivalId;
            openModal(festivalId);
        }
        
        // Event buttons
        if (event.target.closest('.event-btn')) {
            const eventName = event.target.closest('.event-btn').dataset.eventName;
            openModal(eventName);
        }
        
        // Reminder buttons
        if (event.target.closest('.modal-reminder')) {
            const festivalId = event.target.closest('.modal-reminder').dataset.festivalId;
            setReminder(festivalId);
        }
    });
}

// ======================
// NOTIFICATION FUNCTIONS
// ======================
function setupNotificationPermission() {
    if ('Notification' in window) {
        Notification.requestPermission().then(permission => {
            console.log('Notification permission:', permission);
        });
    }
}

function setReminder(festivalId) {
    const festival = festivalData.find(f => f.id === festivalId);
    if (!festival) return;

    const email = prompt(`Enter your email to be reminded about ${festival.name}:`);
    if (!email || !email.includes('@')) {
        alert('Please enter a valid email address');
        return;
    }

    // In a real app, you would send this to your backend
    console.log(`Reminder set for ${festival.name} on ${festival.date} for ${email}`);
    alert(`✅ You'll receive a reminder for ${festival.name} at ${email}`);
}

function checkReminderNotifications() {
    const email = prompt('Enter your email to check reminders:');
    if (!email) return;

    // Simulate checking reminders
    const upcoming = festivalData.filter(festival => {
        const today = new Date();
        const festivalDate = new Date(festival.date);
        return festivalDate > today;
    });

    if (upcoming.length === 0) {
        alert("No upcoming festival reminders found");
        return;
    }

    let message = `Upcoming festivals for ${email}:\n\n`;
    upcoming.forEach(festival => {
        message += `• ${festival.name} - ${formatDate(festival.date)}\n`;
    });

    alert(message);
}

// ======================
// GOOGLE TRANSLATE
// ======================
function initGoogleTranslate() {
    if (typeof google !== 'undefined') {
        googleTranslateElementInit();
    } else {
        console.warn('Google Translate API not loaded');
    }
}

function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: 'en,bn,hi,ar',
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE
    }, 'google_translate_element');
}
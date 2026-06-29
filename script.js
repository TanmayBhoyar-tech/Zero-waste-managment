// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
}

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Pickup Form Handling
const pickupForm = document.getElementById('pickupForm');
if (pickupForm) {
    pickupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(pickupForm);
        const data = Object.fromEntries(formData);
        
        // Validate form
        let isValid = true;
        const requiredFields = ['name', 'email', 'phone', 'address', 'date', 'time', 'items'];
        
        requiredFields.forEach(field => {
            const input = pickupForm.querySelector(`[name="${field}"]`);
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#e74c3c';
            } else {
                input.style.borderColor = '#e0e0e0';
            }
        });
        
        if (isValid) {
            // Show success message
            showNotification('Pickup scheduled successfully! We will contact you shortly.', 'success');
            pickupForm.reset();
            
            // Set minimum date to today
            const dateInput = pickupForm.querySelector('#date');
            if (dateInput) {
                const today = new Date().toISOString().split('T')[0];
                dateInput.setAttribute('min', today);
            }
        } else {
            showNotification('Please fill in all required fields.', 'error');
        }
    });
}

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Validate form
        let isValid = true;
        const requiredFields = ['name', 'email', 'subject', 'message'];
        
        requiredFields.forEach(field => {
            const input = contactForm.querySelector(`[name="${field}"]`);
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#e74c3c';
            } else {
                input.style.borderColor = '#e0e0e0';
            }
        });
        
        // Email validation
        const emailInput = contactForm.querySelector('#email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value && !emailRegex.test(emailInput.value)) {
            isValid = false;
            emailInput.style.borderColor = '#e74c3c';
        }
        
        if (isValid) {
            // Show success message
            showNotification('Message sent successfully! We will get back to you soon.', 'success');
            contactForm.reset();
        } else {
            showNotification('Please fill in all required fields correctly.', 'error');
        }
    });
}

// Notification System
function showNotification(message, type) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#2ecc71' : '#e74c3c'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 15px;
        animation: slideIn 0.3s ease;
    `;
    
    const notificationContent = notification.querySelector('.notification-content');
    notificationContent.style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
    `;
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        font-size: 1rem;
    `;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Close button functionality
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// FAQ Accordion
const faqQuestions = document.querySelectorAll('.faq-question');
if (faqQuestions.length > 0) {
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const isActive = question.classList.contains('active');
            
            // Close all other FAQs
            faqQuestions.forEach(q => {
                q.classList.remove('active');
                q.nextElementSibling.classList.remove('active');
            });
            
            // Toggle current FAQ
            if (!isActive) {
                question.classList.add('active');
                answer.classList.add('active');
            }
        });
    });
}

// Scroll Animation for Elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animation
const animateElements = document.querySelectorAll('.feature-card, .stat-card, .service-card, .team-card, .cert-card, .testimonial-card');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Navbar Background on Scroll
const navbar = document.querySelector('.navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
}

// Set Minimum Date for Date Inputs
const dateInputs = document.querySelectorAll('input[type="date"]');
dateInputs.forEach(input => {
    const today = new Date().toISOString().split('T')[0];
    input.setAttribute('min', today);
});

// Counter Animation for Stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const updateCounter = () => {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start).toLocaleString() + '+';
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString() + '+';
        }
    };
    
    updateCounter();
}

// Trigger counter animation when stats section is visible
const statsSection = document.querySelector('.stats');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = statsSection.querySelectorAll('.stat-card h3');
                statNumbers.forEach(stat => {
                    const text = stat.textContent;
                    const number = parseInt(text.replace(/[^0-9]/g, ''));
                    if (number && !stat.classList.contains('animated')) {
                        stat.classList.add('animated');
                        animateCounter(stat, number);
                    }
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statsObserver.observe(statsSection);
}

// Form Input Focus Effects
const formInputs = document.querySelectorAll('input, select, textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', () => {
        input.parentElement.classList.remove('focused');
    });
});

// Add focus styles
const focusStyle = document.createElement('style');
focusStyle.textContent = `
    .form-group.focused label {
        color: #2ecc71;
    }
    
    .form-group.focused input,
    .form-group.focused select,
    .form-group.focused textarea {
        border-color: #2ecc71;
        box-shadow: 0 0 0 3px rgba(46, 204, 113, 0.1);
    }
`;
document.head.appendChild(focusStyle);

// Lazy Loading for Images (if any are added later)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    const lazyImages = document.querySelectorAll('img.lazy');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Hide loading screen
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
        }, 2000);
    }
    
    // Add loaded class to body for any CSS transitions
    document.body.classList.add('loaded');
    
    // Initialize new features
    initAuthModal();
    initCounters();
    initSuccessStories();
    initMarketplacePanel();
    initChatPanel();
    initProfileItems();
    setCurrentDate();
});

// Add loaded class styles
const loadedStyle = document.createElement('style');
loadedStyle.textContent = `
    body.loaded * {
        transition: opacity 0.3s ease, transform 0.3s ease;
    }
`;
document.head.appendChild(loadedStyle);

// ============================================
// LOADING SCREEN
// ============================================

// ============================================
// AUTH MODAL FUNCTIONALITY
// ============================================

function initAuthModal() {
    const authModal = document.getElementById('authModal');
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const closeAuthModal = document.getElementById('closeAuthModal');
    const authTabs = document.querySelectorAll('.auth-tab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (!authModal) return;
    
    // Open modal
    loginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        authModal.classList.add('active');
        document.querySelector('[data-tab="login"]').click();
    });
    
    registerBtn.addEventListener('click', (e) => {
        e.preventDefault();
        authModal.classList.add('active');
        document.querySelector('[data-tab="register"]').click();
    });
    
    // Close modal
    closeAuthModal.addEventListener('click', () => {
        authModal.classList.remove('active');
    });
    
    // Close on outside click
    authModal.addEventListener('click', (e) => {
        if (e.target === authModal) {
            authModal.classList.remove('active');
        }
    });
    
    // Tab switching
    authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            authTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const tabName = tab.dataset.tab;
            document.querySelectorAll('.auth-form').forEach(form => {
                form.classList.remove('active');
            });
            document.querySelector(`#${tabName}Form`).classList.add('active');
        });
    });
    
    // Form submissions
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Login successful! Welcome back.', 'success');
        authModal.classList.remove('active');
        loginForm.reset();
    });
    
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Registration successful! Welcome to EcoCycle.', 'success');
        authModal.classList.remove('active');
        registerForm.reset();
    });
}

// ============================================
// ENHANCED COUNTER ANIMATION
// ============================================

function initCounters() {
    const counters = document.querySelectorAll('.counter');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.target);
                
                if (target && !counter.classList.contains('animated')) {
                    counter.classList.add('animated');
                    animateCounter(counter, target);
                }
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => counterObserver.observe(counter));
}

function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const updateCounter = () => {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start).toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
        }
    };
    
    updateCounter();
}

// ============================================
// SUCCESS STORIES CAROUSEL
// ============================================

function initSuccessStories() {
    const storyCards = document.querySelectorAll('.story-card');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    
    if (storyCards.length === 0) return;
    
    function showSlide(index) {
        storyCards.forEach((card, i) => {
            card.classList.remove('active');
            if (i === index) {
                card.classList.add('active');
            }
        });
        
        dots.forEach((dot, i) => {
            dot.classList.remove('active');
            if (i === index) {
                dot.classList.add('active');
            }
        });
        
        currentSlide = index;
    }
    
    // Auto-advance slides
    setInterval(() => {
        currentSlide = (currentSlide + 1) % storyCards.length;
        showSlide(currentSlide);
    }, 5000);
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });
}

// ============================================
// SET CURRENT DATE FOR GREEN TIP
// ============================================

function setCurrentDate() {
    const currentDateElement = document.getElementById('currentDate');
    if (currentDateElement) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        currentDateElement.textContent = new Date().toLocaleDateString('en-US', options);
    }
}

// ============================================
// ENHANCED SCROLL ANIMATIONS
// ============================================

// Observe new elements for scroll animation
const newAnimateElements = document.querySelectorAll('.category-card, .reward-card, .badges-card, .leaderboard-item, .impact-card, .tip-card, .story-card, .item-card, .event-card, .lost-card, .notice-card, .profile-card');
newAnimateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ============================================
// MARKETPLACE AND PROFILE MANAGEMENT
// ============================================

const marketplaceItems = [
    {
        id: 1,
        title: 'Stack of Children’s Books',
        category: 'Books',
        location: 'Downtown Library',
        description: 'A collection of gently used storybooks and school readers.',
        image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80',
        posted: '2 hours ago'
    },
    {
        id: 2,
        title: 'Solid Wood Side Table',
        category: 'Furniture',
        location: 'Westside Community Center',
        description: 'Perfect condition side table available for pickup.',
        image: 'https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=900&q=80',
        posted: '1 day ago'
    },
    {
        id: 3,
        title: 'Winter Jacket Bundle',
        category: 'Clothes',
        location: 'Greenwood Park',
        description: 'Assorted warm jackets and scarves for kids and adults.',
        image: 'https://images.unsplash.com/photo-1520975916995-01ebe3b1ae16?auto=format&fit=crop&w=900&q=80',
        posted: '3 days ago'
    },
    {
        id: 4,
        title: 'Working Laptop',
        category: 'Electronics',
        location: 'Community Tech Hub',
        description: 'Laptop with charger and case. Ready to use.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
        posted: '5 days ago'
    },
    {
        id: 5,
        title: 'Kitchenware Set',
        category: 'Household',
        location: 'Riverside Apartment',
        description: 'Cookware, plates, and utensils in good condition.',
        image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
        posted: '6 days ago'
    },
    {
        id: 6,
        title: 'Fresh Meal Boxes',
        category: 'Food',
        location: 'City Shelter',
        description: 'Prepared meals packaged for delivery to orphanages.',
        image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=80',
        posted: '8 hours ago'
    }
];

let currentItems = [...marketplaceItems];
let wishlist = new Set();

function initMarketplacePanel() {
    const itemSearch = document.getElementById('itemSearch');
    const categoryFilter = document.getElementById('categoryFilter');
    const addItemBtn = document.getElementById('addItemBtn');

    renderMarketplaceItems(currentItems);

    if (itemSearch) {
        itemSearch.addEventListener('input', filterMarketplace);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterMarketplace);
    }

    if (addItemBtn) {
        addItemBtn.addEventListener('click', addNewItem);
    }
}

function renderMarketplaceItems(items) {
    const marketplaceGrid = document.getElementById('marketplaceGrid');
    if (!marketplaceGrid) return;

    marketplaceGrid.innerHTML = items.map(item => `
        <div class="item-card glassmorphism">
            <img src="${item.image}" alt="${item.title}">
            <div class="item-content">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <div class="item-meta">
                    <span>${item.category}</span>
                    <span>${item.location}</span>
                </div>
                <div class="item-actions">
                    <button onclick="editMarketplaceItem(${item.id})">Edit</button>
                    <button onclick="deleteMarketplaceItem(${item.id})" class="delete-btn">Delete</button>
                    <button class="wishlist-btn ${wishlist.has(item.id) ? 'active' : ''}" onclick="toggleWishlist(${item.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
                <div class="item-posted">Posted: ${item.posted}</div>
            </div>
        </div>
    `).join('');
}

function filterMarketplace() {
    const itemSearch = document.getElementById('itemSearch');
    const categoryFilter = document.getElementById('categoryFilter');
    if (!itemSearch || !categoryFilter) return;

    const searchTerm = itemSearch.value.toLowerCase();
    const category = categoryFilter.value;

    const filtered = marketplaceItems.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchTerm) || item.description.toLowerCase().includes(searchTerm) || item.location.toLowerCase().includes(searchTerm);
        const matchesCategory = category === 'all' || item.category === category;
        return matchesSearch && matchesCategory;
    });

    currentItems = filtered;
    renderMarketplaceItems(filtered);
    renderProfileItems();
}

function toggleWishlist(itemId) {
    if (wishlist.has(itemId)) {
        wishlist.delete(itemId);
        showNotification('Removed from wishlist.', 'success');
    } else {
        wishlist.add(itemId);
        showNotification('Added to wishlist.', 'success');
    }
    renderMarketplaceItems(currentItems);
}

function editMarketplaceItem(itemId) {
    const item = marketplaceItems.find(item => item.id === itemId);
    if (!item) return;

    const updatedTitle = prompt('Edit item title:', item.title);
    if (updatedTitle && updatedTitle.trim()) {
        item.title = updatedTitle.trim();
    }

    const updatedLocation = prompt('Edit location:', item.location);
    if (updatedLocation && updatedLocation.trim()) {
        item.location = updatedLocation.trim();
    }

    const updatedDescription = prompt('Edit description:', item.description);
    if (updatedDescription && updatedDescription.trim()) {
        item.description = updatedDescription.trim();
    }

    renderMarketplaceItems(currentItems);
    renderProfileItems();
    showNotification('Item updated successfully.', 'success');
}

function deleteMarketplaceItem(itemId) {
    const index = marketplaceItems.findIndex(item => item.id === itemId);
    if (index !== -1 && confirm('Delete this item from your listing?')) {
        marketplaceItems.splice(index, 1);
        currentItems = currentItems.filter(item => item.id !== itemId);
        wishlist.delete(itemId);
        renderMarketplaceItems(currentItems);
        renderProfileItems();
        showNotification('Item deleted successfully.', 'success');
    }
}

function initProfileItems() {
    renderProfileItems();
}

function renderProfileItems() {
    const profileItemList = document.getElementById('profileItemList');
    if (!profileItemList) return;

    profileItemList.innerHTML = marketplaceItems.map(item => `
        <div class="item-row">
            <span>${item.title} — ${item.category}</span>
            <div>
                <button onclick="editMarketplaceItem(${item.id})">Edit</button>
                <button class="delete-btn" onclick="deleteMarketplaceItem(${item.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

function addNewItem() {
    const title = prompt('Item title');
    if (!title) return;
    const category = prompt('Category (Books, Furniture, Clothes, Electronics, Household, Food)');
    if (!category) return;
    const location = prompt('Location');
    if (!location) return;
    const description = prompt('Description');
    if (!description) return;
    const image = prompt('Image URL (optional)') || 'https://images.unsplash.com/photo-1520975916995-01ebe3b1ae16?auto=format&fit=crop&w=900&q=80';

    const newItem = {
        id: Date.now(),
        title: title.trim(),
        category: category.trim(),
        location: location.trim(),
        description: description.trim(),
        image,
        posted: 'Just now'
    };

    marketplaceItems.unshift(newItem);
    currentItems = [newItem, ...currentItems];
    renderMarketplaceItems(currentItems);
    renderProfileItems();
    showNotification('Item added to your listing.', 'success');
}

function initChatPanel() {
    const chatBtn = document.getElementById('chatBtn');
    const chatPanel = document.getElementById('chatPanel');
    const closeChat = document.getElementById('closeChat');

    if (!chatBtn || !chatPanel || !closeChat) return;

    chatBtn.addEventListener('click', () => {
        chatPanel.classList.add('open');
    });

    closeChat.addEventListener('click', () => {
        chatPanel.classList.remove('open');
    });
    
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            chatPanel.classList.remove('open');
        }
    });
}


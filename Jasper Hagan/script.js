// Preloader - lasts 5 seconds
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    const body = document.body;
    
    if (preloader) {
        // Wait 5 seconds before hiding preloader
        setTimeout(() => {
            preloader.classList.add('hidden');
            body.classList.remove('preloader-active');
            
            // Remove preloader from DOM after animation
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 5000);
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll animation to elements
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

// Shared counter state
let globalSeatsLeft = 47;
let globalJoinedToday = 23;
const MIN_SEATS = 35;

// Function to update all seat counters
function updateSeatCounters(newCount) {
    globalSeatsLeft = Math.max(MIN_SEATS, newCount);
    
    // Update hero counter
    const heroSeats = document.getElementById('heroSeatsLeft');
    if (heroSeats) {
        heroSeats.textContent = globalSeatsLeft;
    }
    
    // Update sticky CTA counter badge
    const stickySeats = document.getElementById('countdownSeats');
    if (stickySeats) {
        stickySeats.textContent = globalSeatsLeft;
    }
}

// Function to update joined today counter
function updateJoinedToday(newCount) {
    globalJoinedToday = newCount;
    
    // Update hero joined today counter
    const heroJoined = document.getElementById('heroJoinedToday');
    if (heroJoined) {
        heroJoined.textContent = globalJoinedToday;
    }
}

// Set body to preloader-active on load
document.body.classList.add('preloader-active');

// Observe all cards and sections
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.benefit-card, .gift-card, .testimonial-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Initialize typewriter effect
    initTypewriter();
    
    // Initialize social proof widget
    initSocialProof();
    
    // Initialize sticky CTA with countdown
    initStickyCTA();
    
    // Initialize hero live counter
    initHeroLiveCounter();
    
    // Initialize benefits tabs
    initBenefitsTabs();
    
    // Initialize email popup
    initEmailPopup();
});

// Floating Social Proof Cards
function initSocialProof() {
    const floatingContainer = document.getElementById('floatingSocialProof');
    
    // Sample names for social proof
    const names = [
        { name: 'Sarah M.', location: 'Los Angeles, CA' },
        { name: 'Marcus T.', location: 'Atlanta, GA' },
        { name: 'Jessica K.', location: 'New York, NY' },
        { name: 'David R.', location: 'Chicago, IL' },
        { name: 'Amanda L.', location: 'Miami, FL' },
        { name: 'James P.', location: 'Houston, TX' },
        { name: 'Michelle B.', location: 'Seattle, WA' },
        { name: 'Robert H.', location: 'Boston, MA' }
    ];
    
    // Add first card after a delay
    setTimeout(() => {
        addFloatingCard();
    }, 3000);
    
    // Add new cards periodically
    setInterval(() => {
        // Only show max 3 cards at once
        const currentCards = floatingContainer.querySelectorAll('.floating-social-card');
        if (currentCards.length < 3) {
            addFloatingCard();
        }
    }, 10000);
    
    function addFloatingCard() {
        const randomName = names[Math.floor(Math.random() * names.length)];
        const timeAgo = Math.floor(Math.random() * 5) + 1;
        const timeText = timeAgo === 1 ? '1 min ago' : `${timeAgo} mins ago`;
        
        const card = document.createElement('div');
        card.className = 'floating-social-card';
        card.innerHTML = `
            <div class="floating-social-avatar">${randomName.name.charAt(0)}</div>
            <div class="floating-social-text">
                <div><span class="floating-social-name">${randomName.name}</span> <span class="floating-social-action">just joined!</span></div>
                <div class="floating-social-time">${timeText}</div>
            </div>
        `;
        
        floatingContainer.appendChild(card);
        
        // Decrease seat counter when card appears (but not below 35)
        if (globalSeatsLeft > MIN_SEATS) {
            updateSeatCounters(globalSeatsLeft - 1);
        }
        
        // Increment joined today counter when card appears
        updateJoinedToday(globalJoinedToday + 1);
        
        // Remove card after animation completes (5 seconds)
        setTimeout(() => {
            if (card.parentNode) {
                card.remove();
            }
        }, 5000);
        
        // Limit total cards in container
        const allCards = floatingContainer.querySelectorAll('.floating-social-card');
        if (allCards.length > 3) {
            allCards[0].remove();
        }
    }
}

// Sticky CTA Button with Countdown
function initStickyCTA() {
    const stickyCTA = document.getElementById('stickyCTA');
    const closeButton = document.getElementById('closeStickyCTA');
    const countdownSeats = document.getElementById('countdownSeats');
    
    // Check if user has closed it before
    const hasClosed = localStorage.getItem('stickyCTAClosed');
    if (hasClosed) {
        return; // Don't show if user closed it
    }
    
    // Initialize with global counter
    if (countdownSeats) {
        countdownSeats.textContent = globalSeatsLeft;
    }
    
    // Show sticky CTA after scroll (or immediately for testing)
    let hasScrolled = false;
    
    // Show immediately on page load (can be changed to require scroll)
    setTimeout(() => {
        stickyCTA.classList.add('show');
    }, 1500);
    
    window.addEventListener('scroll', () => {
        if (!hasScrolled && window.scrollY > 300) {
            hasScrolled = true;
            if (!stickyCTA.classList.contains('show')) {
                setTimeout(() => {
                    stickyCTA.classList.add('show');
                }, 1000);
            }
        }
    });
    
    // Close button functionality
    closeButton.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        stickyCTA.classList.remove('show');
        localStorage.setItem('stickyCTAClosed', 'true');
    });
}

// Hero Live Counter
function initHeroLiveCounter() {
    const heroSeatsLeft = document.getElementById('heroSeatsLeft');
    const heroJoinedToday = document.getElementById('heroJoinedToday');
    
    if (!heroSeatsLeft || !heroJoinedToday) return;
    
    // Initialize with global counters
    heroSeatsLeft.textContent = globalSeatsLeft;
    heroJoinedToday.textContent = globalJoinedToday;
}

// Typewriter Effect
function initTypewriter() {
    const typewriterElement = document.getElementById('typewriterText');
    const cursorElement = document.querySelector('.typewriter-cursor');
    if (!typewriterElement) return;
    
    const fullText = 'YOUR SUCCESS BLUEPRINT STARTS HERE — ';
    const highlightText = 'FOR FREEE';
    const textBeforeHighlight = fullText;
    
    let currentIndex = 0;
    const typingSpeed = 80; // milliseconds per character
    
    function typeCharacter() {
        if (currentIndex < textBeforeHighlight.length) {
            // Regular typing before highlight
            typewriterElement.innerHTML = fullText.substring(0, currentIndex);
            currentIndex++;
            setTimeout(typeCharacter, typingSpeed);
        } else if (currentIndex < textBeforeHighlight.length + highlightText.length) {
            // Typing the highlight part
            const highlightIndex = currentIndex - textBeforeHighlight.length;
            typewriterElement.innerHTML = textBeforeHighlight + 
                '<span class="highlight">' + highlightText.substring(0, highlightIndex) + '</span>';
            currentIndex++;
            setTimeout(typeCharacter, typingSpeed);
        } else {
            // Typing complete - hide cursor
            if (cursorElement) {
                cursorElement.style.display = 'none';
            }
        }
    }
    
    // Start typing after preloader finishes (5 seconds + fade out)
    setTimeout(() => {
        typeCharacter();
    }, 5500);
}

// Benefits Tabs Auto-Switch
function initBenefitsTabs() {
    const tabs = document.querySelectorAll('.benefit-tab');
    const panels = document.querySelectorAll('.benefit-tab-panel');
    
    if (tabs.length === 0 || panels.length === 0) return;
    
    let currentTab = 0;
    const totalTabs = tabs.length;
    const switchInterval = 4000; // Switch every 4 seconds
    
    function switchTab(index) {
        // Remove active class from all tabs and panels
        tabs.forEach(tab => tab.classList.remove('active'));
        panels.forEach(panel => panel.classList.remove('active'));
        
        // Add active class to current tab and panel
        tabs[index].classList.add('active');
        panels[index].classList.add('active');
        
        currentTab = index;
    }
    
    // Manual tab click functionality
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            switchTab(index);
            // Reset auto-switch timer
            clearInterval(autoSwitchInterval);
            autoSwitchInterval = setInterval(() => {
                currentTab = (currentTab + 1) % totalTabs;
                switchTab(currentTab);
            }, switchInterval);
        });
    });
    
    // Auto-switch tabs
    let autoSwitchInterval = setInterval(() => {
        currentTab = (currentTab + 1) % totalTabs;
        switchTab(currentTab);
    }, switchInterval);
    
    // Pause auto-switch on hover
    const tabsContainer = document.getElementById('benefitsTabs');
    if (tabsContainer) {
        tabsContainer.addEventListener('mouseenter', () => {
            clearInterval(autoSwitchInterval);
        });
        
        tabsContainer.addEventListener('mouseleave', () => {
            autoSwitchInterval = setInterval(() => {
                currentTab = (currentTab + 1) % totalTabs;
                switchTab(currentTab);
            }, switchInterval);
        });
    }
}

// Email Popup Handler
function initEmailPopup() {
    const emailPopup = document.getElementById('emailPopup');
    const closeBtn = document.getElementById('closeEmailPopup');
    const emailForm = document.getElementById('emailForm');
    const allCTAs = document.querySelectorAll('[data-cta="join"]');
    
    if (!emailPopup || !emailForm) return;
    
    // Open popup when CTA is clicked
    allCTAs.forEach(cta => {
        cta.addEventListener('click', (e) => {
            e.preventDefault();
            emailPopup.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close popup
    closeBtn.addEventListener('click', () => {
        emailPopup.classList.remove('show');
        document.body.style.overflow = '';
    });
    
    // Close on overlay click
    const overlay = emailPopup.querySelector('.email-popup-overlay');
    if (overlay) {
        overlay.addEventListener('click', () => {
            emailPopup.classList.remove('show');
            document.body.style.overflow = '';
        });
    }
    
    // Handle form submission
    emailForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const userName = document.getElementById('userName').value.trim();
        const userEmail = document.getElementById('userEmail').value.trim();
        
        if (!userName || !userEmail) {
            alert('Please fill in all fields');
            return;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(userEmail)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Redirect to confirmation page with user data
        const params = new URLSearchParams({
            name: userName,
            email: userEmail
        });
        
        window.location.href = `confirmation.html?${params.toString()}`;
    });
}

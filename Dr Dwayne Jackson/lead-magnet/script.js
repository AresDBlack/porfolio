// Preloader
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Simulate minimum loading time for better UX
        setTimeout(() => {
            preloader.classList.add('hidden');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 2000);
    }
});

// Form submission
const leadForm = document.getElementById('leadForm');

if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(leadForm);
        const data = Object.fromEntries(formData);
        
        // Here you would typically send the data to your email service
        // For example: ConvertKit, Mailchimp, etc.
        console.log('Lead form submitted:', data);
        
        // Show success message
        const formCard = leadForm.closest('.form-card');
        formCard.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <div style="width: 80px; height: 80px; margin: 0 auto 1rem; background: linear-gradient(135deg, #58a0e9 0%, #2d6fb5 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2.5rem;">
                    ✓
                </div>
                <h3 style="color: #1A1A1A; margin-bottom: 1rem;">Check Your Email!</h3>
                <p style="color: #666666; margin-bottom: 0;">Your Longevity Supplement Cheat Sheet has been sent to <strong>${data.email}</strong></p>
                <p style="color: #666666; font-size: 0.9rem; margin-top: 0.5rem;">Don't see it? Check your spam folder.</p>
            </div>
        `;
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for animations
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

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.feature-card, .testimonial-card, .benefit-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Social Proof Widget
(function () {
    const events = [
        { name: "Sarah", location: "Vancouver, BC", minutesAgo: 2 },
        { name: "Michael", location: "Toronto, ON", minutesAgo: 4 },
        { name: "Jennifer", location: "Calgary, AB", minutesAgo: 7 },
        { name: "David", location: "Montreal, QC", minutesAgo: 9 },
        { name: "Emily", location: "Ottawa, ON", minutesAgo: 11 },
        { name: "James", location: "Edmonton, AB", minutesAgo: 14 },
        { name: "Lisa", location: "Winnipeg, MB", minutesAgo: 16 },
        { name: "Robert", location: "Victoria, BC", minutesAgo: 19 },
        { name: "Amanda", location: "Halifax, NS", minutesAgo: 22 },
        { name: "Chris", location: "Saskatoon, SK", minutesAgo: 25 }
    ];

    const stackEl = document.getElementById("social-proof-stack");
    if (!stackEl) return;

    let index = 0;

    function renderCards() {
        stackEl.innerHTML = "";
        const slice = [];
        for (let i = 0; i < 3; i++) {
            slice.push(events[(index + i) % events.length]);
        }

        slice.forEach((event, i) => {
            const card = document.createElement("div");
            card.className = "social-proof-card";

            const avatar = document.createElement("div");
            avatar.className = "social-proof-avatar";
            avatar.textContent = event.name.charAt(0).toUpperCase();

            const body = document.createElement("div");
            body.style.display = "flex";
            body.style.flexDirection = "column";
            body.style.gap = "0.1rem";
            
            const strong = document.createElement("div");
            strong.className = "social-proof-text-strong";
            strong.textContent = `${event.name} just downloaded the cheat sheet`;

            const meta = document.createElement("div");
            meta.className = "social-proof-meta";
            meta.textContent = `${event.location} • ${event.minutesAgo} min ago`;

            body.appendChild(strong);
            body.appendChild(meta);

            card.appendChild(avatar);
            card.appendChild(body);

            // Slight stagger on animation
            card.style.animationDelay = `${i * 0.08}s`;
            stackEl.appendChild(card);
        });
    }

    // Initial delay before showing
    setTimeout(() => {
        renderCards();
        setInterval(() => {
            index = (index + 1) % events.length;
            renderCards();
        }, 5500);
    }, 3000);
})();


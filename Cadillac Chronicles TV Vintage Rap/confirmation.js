// Preloader
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 1500);
    }
});

// Get tier from URL parameter
const urlParams = new URLSearchParams(window.location.search);
const tier = urlParams.get('tier') || 'VIP';

// Update tier name
const tierNameElement = document.getElementById('tierName');
if (tierNameElement) {
    tierNameElement.textContent = tier;
}

// Define benefits for each tier
const tierBenefits = {
    'VIP': [
        { title: 'Weekly Webinars', description: 'Access to weekly webinars delivered on a drip schedule' },
        { title: 'Content Club', description: 'Immediate access to exclusive content library' },
        { title: 'Mixer VIP', description: 'Immediate access to VIP mixer events' },
        { title: 'E-Course Modules', description: 'Access to e-course modules (drip or immediate)' }
    ],
    'Silver': [
        { title: 'All VIP Benefits', description: 'Everything included in VIP membership' },
        { title: 'Collabs Linear', description: 'Access to collaboration opportunities' },
        { title: 'Bi-weekly Group Calls', description: 'Join group calls every two weeks' },
        { title: 'Music Review Sessions', description: 'Get your music reviewed by industry professionals' },
        { title: 'Plugin/LUT Library', description: 'Access to professional plugins and LUTs' }
    ],
    'Platinum': [
        { title: 'All Silver Benefits', description: 'Everything included in Silver membership' },
        { title: 'Coaching Calls', description: '2x monthly one-on-one coaching sessions' },
        { title: 'Pitching Resources', description: 'Access to pitching templates and resources' },
        { title: 'Placement Opportunities', description: 'Exclusive placement opportunities' }
    ],
    'Diamond': [
        { title: 'All Platinum Benefits', description: 'Everything included in Platinum membership' },
        { title: "Brian's Direct Access", description: '2x monthly direct access to Brian' },
        { title: 'Network Access Portal', description: 'Exclusive access to network portal' }
    ]
};

// Populate benefits list
const benefitsList = document.getElementById('benefitsList');
if (benefitsList && tierBenefits[tier]) {
    benefitsList.innerHTML = '';
    tierBenefits[tier].forEach(benefit => {
        const benefitItem = document.createElement('div');
        benefitItem.className = 'benefit-item';
        benefitItem.innerHTML = `
            <h4>${benefit.title}</h4>
            <p>${benefit.description}</p>
        `;
        benefitsList.appendChild(benefitItem);
    });
}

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
    const animateElements = document.querySelectorAll('.step-card, .benefit-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});












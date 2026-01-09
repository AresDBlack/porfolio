// Enhanced Mobile menu toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navbar = document.querySelector('.navbar');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        
        // Enhanced hamburger icon animation
        const spans = mobileMenuToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
            spans[0].style.width = '24px';
            spans[1].style.opacity = '0';
            spans[1].style.transform = 'translateX(-20px)';
            spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            spans[2].style.width = '24px';
            mobileMenuToggle.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
        } else {
            spans[0].style.transform = 'none';
            spans[0].style.width = '24px';
            spans[1].style.opacity = '1';
            spans[1].style.transform = 'none';
            spans[2].style.transform = 'none';
            spans[2].style.width = '24px';
            mobileMenuToggle.style.background = 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))';
        }
    });
}

// Dropdown toggle for mobile and prevent navigation
const dropdownToggle = document.querySelector('.dropdown-toggle');
const navDropdown = document.querySelector('.nav-dropdown');

if (dropdownToggle && navDropdown) {
    dropdownToggle.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            navDropdown.classList.toggle('active');
        } else {
            // Prevent navigation on desktop (hover only)
            e.preventDefault();
        }
    });
    
    // Keep dropdown open when hovering over it
    navDropdown.addEventListener('mouseleave', () => {
        if (window.innerWidth > 768) {
            // Dropdown closes automatically on mouse leave via CSS
        }
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-menu a:not(.dropdown-toggle)');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
            const spans = mobileMenuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[1].style.transform = 'none';
            spans[2].style.transform = 'none';
            mobileMenuToggle.style.background = 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))';
            navDropdown.classList.remove('active');
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (navbar) {
        if (currentScroll > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.12)';
            navbar.style.padding = '0';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.85)';
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.08)';
        }
    }
    
    lastScroll = currentScroll;
});

// Add stagger animation to nav links on load
document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-menu li');
    navItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(-10px)';
        item.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 50 + 200);
    });
});

// Smooth scrolling for anchor links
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

// Enhanced scroll animations
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Stagger animations for child elements
            const cards = entry.target.querySelectorAll('.award-card, .publication-card, .editorial-column');
            cards.forEach((card, cardIndex) => {
                setTimeout(() => {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(30px)';
                    card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                    
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                }, cardIndex * 100);
            });
            
            // Animate quote card
            const quoteCard = entry.target.querySelector('.quote-card');
            if (quoteCard && !quoteCard.classList.contains('animated')) {
                quoteCard.classList.add('animated');
                setTimeout(() => {
                    quoteCard.style.opacity = '0';
                    quoteCard.style.transform = 'scale(0.95)';
                    quoteCard.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                    
                    setTimeout(() => {
                        quoteCard.style.opacity = '1';
                        quoteCard.style.transform = 'scale(1)';
                    }, 100);
                }, 200);
            }
        }
    });
}, observerOptions);

// Observe sections for fade-in effect
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section:not(.hero)');
    sections.forEach((section, index) => {
        observer.observe(section);
    });
    
    // Animate hero immediately
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.opacity = '1';
    }
    
    // Enhanced parallax effect to hero background on scroll
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroBg = document.querySelector('.hero-background');
        const shapes = document.querySelectorAll('.shape');
        const orbs = document.querySelectorAll('.orb');
        
        if (heroBg && scrolled < window.innerHeight) {
            heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        // Parallax for shapes
        shapes.forEach((shape, index) => {
            if (scrolled < window.innerHeight) {
                const speed = (index % 3 + 1) * 0.3;
                shape.style.transform += ` translateY(${scrolled * speed}px)`;
            }
        });
        
        // Parallax for orbs
        orbs.forEach((orb, index) => {
            if (scrolled < window.innerHeight) {
                const speed = (index % 2 + 1) * 0.2;
                orb.style.transform += ` translateY(${scrolled * speed}px)`;
            }
        });
    });
    
    // Mouse follow effect for hero section
    if (hero) {
        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
            
            const shapes = document.querySelectorAll('.shape');
            const orbs = document.querySelectorAll('.orb');
            const orbits = document.querySelectorAll('.orbit');
            
            // Subtle mouse follow for shapes
            shapes.forEach((shape, index) => {
                const intensity = (index % 3 + 1) * 10;
                const currentTransform = shape.style.transform || '';
                const baseTransform = currentTransform.split('translate(')[0];
                shape.style.transform = `${baseTransform} translate(${x * intensity}px, ${y * intensity}px)`;
            });
            
            // Mouse follow for orbs
            orbs.forEach((orb, index) => {
                const intensity = (index % 2 + 1) * 15;
                const currentTransform = orb.style.transform || '';
                const baseTransform = currentTransform.split('translate(')[0];
                orb.style.transform = `${baseTransform} translate(${x * intensity}px, ${y * intensity}px)`;
            });
            
            // Mouse follow for orbiting elements
            orbits.forEach((orbit, index) => {
                const intensity = (index % 2 + 1) * 8;
                const currentTransform = orbit.style.transform || '';
                const baseTransform = currentTransform.split('translate(')[0];
                orbit.style.transform = `${baseTransform} translate(${x * intensity}px, ${y * intensity}px)`;
            });
        });
    }
    
    // Add floating animation to award icons
    const awardIcons = document.querySelectorAll('.award-icon');
    awardIcons.forEach((icon, index) => {
        icon.style.animationDelay = `${index * 0.3}s`;
    });
    
    // Add hover ripple effect to buttons
    const buttons = document.querySelectorAll('.cta-button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});


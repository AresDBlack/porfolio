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
    const animateElements = document.querySelectorAll('.feature-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add interactive hover effects to pricing cards
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach(card => {
        // Add click ripple effect
        card.addEventListener('click', function(e) {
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

    // Sticky side scroll effect
    const cadillacImage = document.querySelector('.cadillac-image');
    const aboutImageContainer = document.querySelector('.about-image');
    const aboutSection = document.querySelector('.about');
    
    if (cadillacImage && aboutImageContainer && aboutSection) {
        const updateScroll = () => {
            // Wait for image to load
            if (!cadillacImage.complete || cadillacImage.naturalHeight === 0) {
                return;
            }
            
            const rect = aboutSection.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const containerHeight = aboutImageContainer.offsetHeight;
            
            // Get image dimensions
            const imageHeight = cadillacImage.naturalHeight;
            const imageWidth = cadillacImage.naturalWidth;
            
            // Calculate displayed image height based on container width
            const containerWidth = aboutImageContainer.offsetWidth;
            const aspectRatio = imageHeight / imageWidth;
            const displayedImageHeight = containerWidth * aspectRatio;
            
            // Calculate how much the image can move
            const maxMovement = Math.max(0, displayedImageHeight - containerHeight);
            
            if (maxMovement > 0 && rect.top <= 100 && rect.bottom >= windowHeight) {
                // Calculate scroll progress through the section
                // Progress = 0 when section top reaches sticky position
                // Progress = 1 when section bottom reaches viewport bottom
                const sectionTop = rect.top;
                const sectionHeight = rect.height;
                const stickyTop = 100; // Match the sticky top value
                
                // When section top is at sticky position: progress = 0
                // When section bottom is at viewport bottom: progress = 1
                const scrollStart = stickyTop;
                const scrollEnd = windowHeight - sectionHeight;
                const scrollRange = scrollEnd - scrollStart;
                
                let scrollProgress = 0;
                if (scrollRange > 0) {
                    scrollProgress = (sectionTop - scrollStart) / scrollRange;
                    scrollProgress = Math.max(0, Math.min(1, scrollProgress));
                }
                
                // Move image: translateY goes from 0 to -maxMovement
                const translateY = scrollProgress * maxMovement;
                cadillacImage.style.transform = `translateY(-${translateY}px)`;
            } else if (rect.top > 100) {
                // Section above sticky position - show top
                cadillacImage.style.transform = `translateY(0)`;
            } else if (rect.bottom < windowHeight) {
                // Section below viewport - show bottom
                cadillacImage.style.transform = `translateY(-${maxMovement}px)`;
            }
        };
        
        // Wait for image to load
        if (cadillacImage.complete && cadillacImage.naturalHeight > 0) {
            updateScroll();
        } else {
            cadillacImage.addEventListener('load', updateScroll);
        }
        
        window.addEventListener('scroll', updateScroll, { passive: true });
        window.addEventListener('resize', updateScroll, { passive: true });
        
        // Initial call
        setTimeout(updateScroll, 500);
    }

    // Typewriter effect for "In Motion."
    const typewriterText = document.querySelector('.typewriter-text');
    if (typewriterText) {
        const originalText = typewriterText.textContent.trim();
        typewriterText.textContent = '';
        typewriterText.style.opacity = '1';
        typewriterText.style.transform = 'translateY(0)';
        
        let charIndex = 0;
        const typeSpeed = 120; // milliseconds per character
        const startDelay = 2000; // Start after other animations (2 seconds)
        
        setTimeout(() => {
            const typeInterval = setInterval(() => {
                if (charIndex < originalText.length) {
                    typewriterText.textContent += originalText.charAt(charIndex);
                    charIndex++;
                } else {
                    clearInterval(typeInterval);
                    // Keep cursor blinking after typing is complete
                    typewriterText.classList.add('typing-complete');
                }
            }, typeSpeed);
        }, startDelay);
    }
});


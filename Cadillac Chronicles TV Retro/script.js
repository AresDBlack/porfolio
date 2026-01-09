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

    // Typewriter effect for "In Motion."
    const typewriterText = document.querySelector('.typewriter-text');
    if (typewriterText) {
        const originalText = typewriterText.textContent.trim();
        typewriterText.textContent = '';
        typewriterText.style.opacity = '1';
        typewriterText.style.transform = 'translateX(0)';
        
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

    // Pricing card detail panel and interactive effects
    const pricingCards = document.querySelectorAll('.pricing-card');
    const detailPanel = document.getElementById('pricing-detail-panel');
    const visualPanel = document.getElementById('pricing-visual-panel');
    const detailCloseBtn = document.querySelector('.detail-panel-close');
    
    const tierDetails = {
        'VIP': {
            description: 'Start your journey with essential access to our community resources and weekly learning opportunities.',
            benefits: [
                'Weekly live webinars with industry experts',
                'Immediate access to Content Club library',
                'VIP access to exclusive mixers and events',
                'Complete E-Course module library',
                'Community forum access',
                'Monthly newsletter with exclusive tips'
            ],
            stats: {
                'Monthly Value': '$500+',
                'Community Size': '500+ Members',
                'Response Time': '48 Hours'
            },
            highlight: 'Perfect starting point for artists ready to build their foundation and connect with like-minded creators.'
        },
        'Silver': {
            description: 'Elevate your experience with enhanced collaboration tools and regular group interactions designed to accelerate your growth.',
            benefits: [
                'All VIP benefits included',
                'Collabs Linear platform access',
                'Bi-weekly group coaching calls',
                'Personal music review sessions',
                'Exclusive Plugin/LUT Library',
                'Priority event registration',
                'Advanced resource materials'
            ],
            stats: {
                'Monthly Value': '$1,200+',
                'Community Size': '200+ Members',
                'Response Time': '24 Hours'
            },
            highlight: 'Most popular choice for serious artists seeking regular guidance and collaboration opportunities.'
        },
        'Platinum': {
            description: 'Unlock premium coaching and strategic resources to take your career to the next level with personalized guidance.',
            benefits: [
                'All Silver benefits included',
                '2x monthly one-on-one coaching calls',
                'Comprehensive pitching resources',
                'Direct placement opportunities',
                'Industry connection introductions',
                'Custom strategy development',
                'Priority support access'
            ],
            stats: {
                'Monthly Value': '$2,500+',
                'Community Size': '100+ Members',
                'Response Time': '12 Hours'
            },
            highlight: 'For established artists ready to take strategic steps toward major opportunities and placements.'
        },
        'Diamond': {
            description: 'Experience the ultimate level of access with direct mentorship, exclusive network opportunities, and priority placement support.',
            benefits: [
                'All Platinum benefits included',
                '2x monthly direct access to Brian',
                'Exclusive Network Access Portal',
                'Priority placement in opportunities',
                'VIP event invitations',
                'Personalized career roadmap',
                '24/7 priority support'
            ],
            stats: {
                'Monthly Value': '$5,000+',
                'Community Size': '25 Members',
                'Response Time': 'Immediate'
            },
            highlight: 'The ultimate tier for artists committed to reaching the highest levels of success with direct mentorship.'
        }
    };
    
    function showDetailPanel(tier, animate = true) {
        if (!detailPanel || !visualPanel) return;
        
        const details = tierDetails[tier];
        if (!details) return;
        
        // If panel is already showing a different tier, animate the transition
        const currentTier = detailPanel.getAttribute('data-current-tier');
        const isSwitching = animate && currentTier && currentTier !== tier && detailPanel.classList.contains('active');
        
        if (isSwitching) {
            // Slide out both panels first
            detailPanel.classList.add('sliding-out');
            detailPanel.classList.remove('active');
            visualPanel.classList.add('sliding-out');
            visualPanel.classList.remove('active');
            
            setTimeout(() => {
                // Update content while hidden
                updatePanelContent(tier, details);
                updateVisualPanel(tier, details);
                
                // Slide in with new content
                detailPanel.classList.remove('sliding-out');
                detailPanel.classList.add('active', 'sliding-in');
                visualPanel.classList.remove('sliding-out');
                visualPanel.classList.add('active', 'sliding-in');
                
                setTimeout(() => {
                    detailPanel.classList.remove('sliding-in');
                    visualPanel.classList.remove('sliding-in');
                }, 400);
            }, 200);
        } else {
            // Direct show (first time or no animation needed)
            updatePanelContent(tier, details);
            updateVisualPanel(tier, details);
            if (!detailPanel.classList.contains('active')) {
                detailPanel.classList.add('active');
                visualPanel.classList.add('active');
            }
        }
    }
    
    function updateVisualPanel(tier, details) {
        if (!visualPanel) return;
        
        const iconEl = visualPanel.querySelector('.tier-visual-icon');
        const statsEl = visualPanel.querySelector('.tier-stats');
        const highlightEl = visualPanel.querySelector('.tier-highlight');
        
        // Update icon
        if (iconEl) {
            iconEl.className = 'tier-visual-icon ' + tier.toLowerCase();
        }
        
        // Update stats
        if (statsEl && details.stats) {
            statsEl.innerHTML = Object.entries(details.stats)
                .map(([key, value]) => `
                    <div class="tier-stats-item">
                        <span>${key}:</span>
                        <strong>${value}</strong>
                    </div>
                `).join('');
        }
        
        // Update highlight
        if (highlightEl && details.highlight) {
            highlightEl.textContent = details.highlight;
        }
        
        visualPanel.setAttribute('data-current-tier', tier);
    }
    
    function updatePanelContent(tier, details) {
        const tierNameEl = detailPanel.querySelector('.detail-tier-name');
        const descriptionEl = detailPanel.querySelector('.detail-description');
        const benefitsEl = detailPanel.querySelector('.detail-benefits');
        
        if (tierNameEl) tierNameEl.textContent = tier;
        if (descriptionEl) descriptionEl.textContent = details.description;
        
        if (benefitsEl) {
            benefitsEl.innerHTML = `
                <h4>What's Included:</h4>
                <ul>
                    ${details.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
                </ul>
            `;
        }
        
        detailPanel.setAttribute('data-current-tier', tier);
    }
    
    function hideDetailPanel() {
        if (detailPanel) {
            detailPanel.classList.remove('active', 'sliding-out', 'sliding-in');
            detailPanel.removeAttribute('data-current-tier');
        }
        if (visualPanel) {
            visualPanel.classList.remove('active', 'sliding-out', 'sliding-in');
            visualPanel.removeAttribute('data-current-tier');
        }
    }
    
    let hidePanelTimeout = null;
    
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
        
        // Detect touch device
        const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        
        // Add hover detail panel (desktop) or click (mobile)
        if (isTouchDevice) {
            // Mobile: Use click/tap instead of hover
            let isPanelOpen = false;
            card.addEventListener('click', (e) => {
                // Don't trigger if clicking the button link
                if (e.target.closest('a.btn')) {
                    return;
                }
                
                e.preventDefault();
                e.stopPropagation();
                
                const tier = card.getAttribute('data-tier');
                if (tier) {
                    const currentTier = detailPanel ? detailPanel.getAttribute('data-current-tier') : null;
                    if (currentTier === tier && isPanelOpen) {
                        // Close if clicking same card
                        hideDetailPanel();
                        isPanelOpen = false;
                    } else {
                        // Open/switch panel
                        const shouldAnimate = currentTier && currentTier !== tier && detailPanel && detailPanel.classList.contains('active');
                        showDetailPanel(tier, shouldAnimate);
                        isPanelOpen = true;
                    }
                }
            });
        } else {
            // Desktop: Use hover
            card.addEventListener('mouseenter', () => {
                // Clear any pending hide timeout
                if (hidePanelTimeout) {
                    clearTimeout(hidePanelTimeout);
                    hidePanelTimeout = null;
                }
                
                const tier = card.getAttribute('data-tier');
                if (tier) {
                    // Check if we're switching from another card
                    const currentTier = detailPanel ? detailPanel.getAttribute('data-current-tier') : null;
                    const shouldAnimate = currentTier && currentTier !== tier && detailPanel && detailPanel.classList.contains('active');
                    showDetailPanel(tier, shouldAnimate);
                }
            });
            
            card.addEventListener('mouseleave', (e) => {
                // Check if mouse is moving to another card or the panel
                const relatedTarget = e.relatedTarget;
                const isMovingToCard = relatedTarget && relatedTarget.closest('.pricing-card');
                const isMovingToPanel = relatedTarget && (relatedTarget === detailPanel || relatedTarget.closest('.pricing-detail-panel'));
                
                // Only hide if not moving to another card or panel
                if (!isMovingToCard && !isMovingToPanel) {
                    hidePanelTimeout = setTimeout(() => {
                        hideDetailPanel();
                        hidePanelTimeout = null;
                    }, 150);
                }
            });
        }
    });
    
    if (detailPanel) {
        detailPanel.addEventListener('mouseenter', () => {
            // Clear any pending hide timeout when entering panel
            if (hidePanelTimeout) {
                clearTimeout(hidePanelTimeout);
                hidePanelTimeout = null;
            }
        });
        
        detailPanel.addEventListener('mouseleave', (e) => {
            // Check if mouse is moving to a card
            const relatedTarget = e.relatedTarget;
            const isMovingToCard = relatedTarget && relatedTarget.closest('.pricing-card');
            
            // Only hide if not moving to a card
            if (!isMovingToCard) {
                hidePanelTimeout = setTimeout(() => {
                    hideDetailPanel();
                    hidePanelTimeout = null;
                }, 150);
            }
        });
    }
    
    if (detailCloseBtn) {
        detailCloseBtn.addEventListener('click', hideDetailPanel);
    }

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
});


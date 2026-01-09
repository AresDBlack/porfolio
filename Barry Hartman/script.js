// ============================================
// Smooth Scrolling & Navigation
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      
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

  // Header scroll effect
  const header = document.querySelector('.main-header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
    } else {
      header.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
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

  // Observe elements for fade-in animation
  const animateElements = document.querySelectorAll('.pain-card, .value-item, .program-card, .testimonial-card, .roi-category');
  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
  });

  // Form handling
  const registrationForm = document.getElementById('registrationForm');
  if (registrationForm) {
    registrationForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        company: document.getElementById('company').value,
        program: document.getElementById('program').value
      };

      // Validate form
      if (!formData.fullName || !formData.email || !formData.phone || !formData.program) {
        alert('Please fill in all required fields.');
        return;
      }

      // Here you would typically send the data to a server
      // For now, we'll just show a success message
      console.log('Form submitted:', formData);
      
      // Show success message
      showSuccessMessage();
    });
  }

  // Counter animation for stats
  const statNumbers = document.querySelectorAll('.stat-number');
  const animateCounter = (element) => {
    const target = element.textContent;
    const isNumber = !isNaN(parseFloat(target));
    
    if (isNumber) {
      const finalValue = parseFloat(target);
      const duration = 2000;
      const increment = finalValue / (duration / 16);
      let current = 0;

      const updateCounter = () => {
        current += increment;
        if (current < finalValue) {
          element.textContent = Math.floor(current);
          requestAnimationFrame(updateCounter);
        } else {
          element.textContent = finalValue;
        }
      };

      updateCounter();
    }
  };

  // Observe stat cards
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const statNumber = entry.target.querySelector('.stat-number');
        if (statNumber && !statNumber.classList.contains('animated')) {
          statNumber.classList.add('animated');
          animateCounter(statNumber);
        }
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-card').forEach(card => {
    statObserver.observe(card);
  });

  // Parallax effect for hero background
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
      heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
  });

  // Add hover effect to CTA buttons
  const ctaButtons = document.querySelectorAll('.cta-primary, .cta-secondary, .cta-program');
  ctaButtons.forEach(button => {
    button.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-3px) scale(1.02)';
    });
    
    button.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
});

// ============================================
// Success Message
// ============================================

function showSuccessMessage() {
  const message = document.createElement('div');
  message.className = 'success-message';
  message.innerHTML = `
    <div class="success-content">
      <div class="success-icon">✓</div>
      <h3>Thank You!</h3>
      <p>Your registration has been received. We'll be in touch shortly.</p>
      <button class="success-close">Close</button>
    </div>
  `;
  
  document.body.appendChild(message);
  
  setTimeout(() => {
    message.classList.add('show');
  }, 10);

  message.querySelector('.success-close').addEventListener('click', () => {
    message.classList.remove('show');
    setTimeout(() => {
      document.body.removeChild(message);
    }, 300);
  });
}

// ============================================
// Add success message styles dynamically
// ============================================

const style = document.createElement('style');
style.textContent = `
  .success-message {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .success-message.show {
    opacity: 1;
  }

  .success-content {
    background: #1a1a1a;
    padding: 3rem;
    border-radius: 20px;
    border: 3px solid #FFD700;
    text-align: center;
    max-width: 500px;
    transform: scale(0.8);
    transition: transform 0.3s ease;
  }

  .success-message.show .success-content {
    transform: scale(1);
  }

  .success-icon {
    width: 80px;
    height: 80px;
    background: #FFD700;
    color: #000;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 3rem;
    font-weight: 900;
    margin: 0 auto 1.5rem;
  }

  .success-content h3 {
    font-size: 2rem;
    font-weight: 700;
    color: #FFD700;
    margin-bottom: 1rem;
  }

  .success-content p {
    color: #cccccc;
    margin-bottom: 2rem;
    line-height: 1.6;
  }

  .success-close {
    padding: 1rem 2rem;
    background: #FFD700;
    color: #000;
    border: none;
    border-radius: 50px;
    font-weight: 700;
    font-size: 1rem;
    cursor: pointer;
    text-transform: uppercase;
    letter-spacing: 1px;
    transition: all 0.3s ease;
  }

  .success-close:hover {
    background: #FFEB3B;
    transform: translateY(-2px);
  }
`;
document.head.appendChild(style);





// Form Validation and Handling

// General Admission Form Handler
document.addEventListener('DOMContentLoaded', function() {
  const gaForm = document.getElementById('registrationForm');
  const vipForm = document.getElementById('vipForm');

  // General Admission Form
  if (gaForm) {
    gaForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const fullName = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();

      // Validation
      if (!validateForm(fullName, email, phone)) {
        return;
      }

      // Redirect to confirmation page with parameters
      const params = new URLSearchParams({
        name: fullName,
        email: email,
        phone: phone
      });

      window.location.href = `general-admission-confirmation.html?${params.toString()}`;
    });
  }

  // VIP Form
  if (vipForm) {
    vipForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const fullName = document.getElementById('vipFullName').value.trim();
      const email = document.getElementById('vipEmail').value.trim();
      const phone = document.getElementById('vipPhone').value.trim();

      // Validation
      if (!validateForm(fullName, email, phone)) {
        return;
      }

      // In a real implementation, you would process payment here
      // For now, we'll redirect to confirmation page
      const params = new URLSearchParams({
        name: fullName,
        email: email,
        phone: phone
      });

      window.location.href = `vip-confirmation.html?${params.toString()}`;
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});

// Form Validation Function
function validateForm(name, email, phone) {
  let isValid = true;
  let errorMessage = '';

  // Name validation
  if (!name || name.length < 2) {
    errorMessage += 'Please enter your full name.\n';
    isValid = false;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errorMessage += 'Please enter a valid email address.\n';
    isValid = false;
  }

  // Phone validation (basic - accepts various formats)
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  if (!phone || phone.length < 10 || !phoneRegex.test(phone)) {
    errorMessage += 'Please enter a valid phone number.\n';
    isValid = false;
  }

  if (!isValid) {
    alert(errorMessage);
    return false;
  }

  return true;
}

// URL Parameter Parser (for confirmation pages)
function getURLParameter(name) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

// Display user information on confirmation pages
function displayUserInfo() {
  const name = getURLParameter('name');
  const email = getURLParameter('email');
  const phone = getURLParameter('phone');

  // Update confirmation message if element exists
  const confirmationMessage = document.getElementById('confirmationMessage');
  if (confirmationMessage && name) {
    // This is handled inline in the confirmation pages
  }

  return { name, email, phone };
}

// Calendar Link Generator
function generateCalendarLink(title, details, location, startDate, endDate) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    details: details,
    location: location
  });

  if (startDate) {
    params.append('dates', `${startDate}/${endDate || startDate}`);
  }

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

// Form Input Formatting
document.addEventListener('DOMContentLoaded', function() {
  // Phone number formatting
  const phoneInputs = document.querySelectorAll('input[type="tel"]');
  phoneInputs.forEach(input => {
    input.addEventListener('input', function(e) {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length > 0) {
        // Format as (XXX) XXX-XXXX
        if (value.length <= 3) {
          value = `(${value}`;
        } else if (value.length <= 6) {
          value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
        } else {
          value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
        }
      }
      e.target.value = value;
    });
  });

  // Email validation on blur
  const emailInputs = document.querySelectorAll('input[type="email"]');
  emailInputs.forEach(input => {
    input.addEventListener('blur', function(e) {
      const email = e.target.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      
      if (email && !emailRegex.test(email)) {
        e.target.style.borderColor = 'var(--danger)';
        showFieldError(e.target, 'Please enter a valid email address');
      } else {
        e.target.style.borderColor = '';
        hideFieldError(e.target);
      }
    });
  });
});

// Show field error
function showFieldError(input, message) {
  hideFieldError(input);
  
  const errorDiv = document.createElement('div');
  errorDiv.className = 'field-error';
  errorDiv.textContent = message;
  errorDiv.style.color = 'var(--danger)';
  errorDiv.style.fontSize = '0.875rem';
  errorDiv.style.marginTop = '0.25rem';
  
  input.parentNode.appendChild(errorDiv);
}

// Hide field error
function hideFieldError(input) {
  const existingError = input.parentNode.querySelector('.field-error');
  if (existingError) {
    existingError.remove();
  }
}

// Scroll animations (optional enhancement)
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Apply scroll animations to sections
document.addEventListener('DOMContentLoaded', function() {
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });
});






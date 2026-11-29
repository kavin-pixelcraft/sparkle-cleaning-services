/**
 * Sparkle Cleaning Services - Main JavaScript
 * Vanilla JS implementation for interactive UI, mobile navigation,
 * date restrictions, form validation, and demo confirmation modal.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================================
     1. DOM Element Selectors
     ========================================================================== */
  const header = document.getElementById('header');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.getElementById('back-to-top');

  // Booking Form Elements
  const bookingForm = document.getElementById('booking-form');
  const submitBtn = document.getElementById('submit-btn');
  const btnText = submitBtn.querySelector('.btn-text');
  const btnLoading = submitBtn.querySelector('.btn-loading');
  const formErrorBanner = document.getElementById('form-error-banner');

  // Form Inputs
  const fullNameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const serviceTypeSelect = document.getElementById('serviceType');
  const propertySizeSelect = document.getElementById('propertySize');
  const bookingDateInput = document.getElementById('bookingDate');
  const timeSlotSelect = document.getElementById('timeSlot');
  const addressInput = document.getElementById('address');
  const consentCheckbox = document.getElementById('consent');

  // Modal Elements
  const confirmationModal = document.getElementById('confirmation-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalOkBtn = document.getElementById('modal-ok-btn');
  const modalSummaryBox = document.getElementById('modal-summary-box');

  // Interactive Service & Pricing Card Buttons
  const selectServiceBtns = document.querySelectorAll('.select-service-btn');
  const selectPricingBtns = document.querySelectorAll('.select-pricing-btn');

  /* ==========================================================================
     2. Mobile Navigation Toggle & Accessibility
     ========================================================================== */
  const toggleMobileMenu = () => {
    const isOpen = hamburgerBtn.classList.toggle('is-active');
    navMenu.classList.toggle('is-active');
    hamburgerBtn.setAttribute('aria-expanded', isOpen.toString());
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  const closeMobileMenu = () => {
    hamburgerBtn.classList.remove('is-active');
    navMenu.classList.remove('is-active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  hamburgerBtn.addEventListener('click', toggleMobileMenu);

  // Close mobile nav when clicking any nav link
  navLinks.forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close mobile nav when clicking outside menu
  document.addEventListener('click', (e) => {
    if (
      navMenu.classList.contains('is-active') &&
      !navMenu.contains(e.target) &&
      !hamburgerBtn.contains(e.target)
    ) {
      closeMobileMenu();
    }
  });

  // Close mobile nav or modal on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (navMenu.classList.contains('is-active')) {
        closeMobileMenu();
      }
      if (confirmationModal.classList.contains('is-open')) {
        closeModal();
      }
    }
  });

  /* ==========================================================================
     3. Header Scroll Effect & Back-to-Top Button
     ========================================================================== */
  const handleScroll = () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;

    // Header styling on scroll
    if (scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Back to top visibility
    if (scrollY > 450) {
      backToTopBtn.classList.add('is-visible');
    } else {
      backToTopBtn.classList.remove('is-visible');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  });

  /* ==========================================================================
     4. Navigation Scrollspy (Active Link Highlighting)
     ========================================================================== */
  const sections = document.querySelectorAll('section[id]');

  const highlightNavOnScroll = () => {
    const scrollY = window.pageYOffset + 180;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNavOnScroll, { passive: true });

  /* ==========================================================================
     5. Date Input Restriction (Prevent Past Dates)
     ========================================================================== */
  const setMinimumBookingDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const minDateString = `${year}-${month}-${day}`;

    // Set HTML5 min attribute
    bookingDateInput.setAttribute('min', minDateString);
  };

  setMinimumBookingDate();

  /* ==========================================================================
     6. Interactive Service & Pricing Card Pre-Selection
     ========================================================================== */
  // Service Cards "Select Service" button
  selectServiceBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceName = btn.getAttribute('data-service');
      if (serviceName) {
        serviceTypeSelect.value = serviceName;
        // Scroll smoothly to booking section
        const bookingSection = document.getElementById('booking');
        bookingSection.scrollIntoView({ behavior: 'smooth' });
        // Visual focus highlight
        setTimeout(() => {
          serviceTypeSelect.focus();
        }, 500);
      }
    });
  });

  // Pricing Cards "Choose Plan" button
  selectPricingBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const packageName = btn.getAttribute('data-package');
      let targetService = 'Residential Home Cleaning';

      if (packageName.includes('Deluxe Deep Clean')) {
        targetService = 'Deep Cleaning Service';
      } else if (packageName.includes('Pristine Estate')) {
        targetService = 'Custom Quote / Package';
      }

      serviceTypeSelect.value = targetService;

      // Scroll smoothly to booking section
      const bookingSection = document.getElementById('booking');
      bookingSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        serviceTypeSelect.focus();
      }, 500);
    });
  });

  /* ==========================================================================
     7. Form Validation & Error Handling
     ========================================================================== */
  const showError = (inputElement, errorElementId, message) => {
    const group = inputElement.closest('.form-group');
    if (group) {
      group.classList.add('has-error');
    }
    const errorEl = document.getElementById(errorElementId);
    if (errorEl) {
      errorEl.textContent = message;
    }
  };

  const clearError = (inputElement, errorElementId) => {
    const group = inputElement.closest('.form-group');
    if (group) {
      group.classList.remove('has-error');
    }
    const errorEl = document.getElementById(errorElementId);
    if (errorEl) {
      errorEl.textContent = '';
    }
  };

  // Field validation rules
  const validateFullName = () => {
    const val = fullNameInput.value.trim();
    if (!val) {
      showError(fullNameInput, 'fullNameError', 'Full name is required.');
      return false;
    }
    if (val.length < 2) {
      showError(fullNameInput, 'fullNameError', 'Name must be at least 2 characters.');
      return false;
    }
    clearError(fullNameInput, 'fullNameError');
    return true;
  };

  const validateEmail = () => {
    const val = emailInput.value.trim();
    // Standard RFC-compliant lightweight email check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!val) {
      showError(emailInput, 'emailError', 'Email address is required.');
      return false;
    }
    if (!emailPattern.test(val)) {
      showError(emailInput, 'emailError', 'Please enter a valid email address.');
      return false;
    }
    clearError(emailInput, 'emailError');
    return true;
  };

  const validatePhone = () => {
    const val = phoneInput.value.trim();
    // Must contain at least 7 digits
    const digitsOnly = val.replace(/\D/g, '');
    if (!val) {
      showError(phoneInput, 'phoneError', 'Phone number is required.');
      return false;
    }
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      showError(phoneInput, 'phoneError', 'Please provide a valid phone number (at least 7 digits).');
      return false;
    }
    clearError(phoneInput, 'phoneError');
    return true;
  };

  const validateServiceType = () => {
    if (!serviceTypeSelect.value) {
      showError(serviceTypeSelect, 'serviceTypeError', 'Please choose a cleaning service.');
      return false;
    }
    clearError(serviceTypeSelect, 'serviceTypeError');
    return true;
  };

  const validatePropertySize = () => {
    if (!propertySizeSelect.value) {
      showError(propertySizeSelect, 'propertySizeError', 'Please select your property size.');
      return false;
    }
    clearError(propertySizeSelect, 'propertySizeError');
    return true;
  };

  const validateBookingDate = () => {
    const val = bookingDateInput.value;
    if (!val) {
      showError(bookingDateInput, 'bookingDateError', 'Preferred date is required.');
      return false;
    }

    const selectedDate = new Date(val);
    selectedDate.setHours(0, 0, 0, 0);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      showError(bookingDateInput, 'bookingDateError', 'Selected date cannot be in the past.');
      return false;
    }

    clearError(bookingDateInput, 'bookingDateError');
    return true;
  };

  const validateTimeSlot = () => {
    if (!timeSlotSelect.value) {
      showError(timeSlotSelect, 'timeSlotError', 'Please choose a convenient time slot.');
      return false;
    }
    clearError(timeSlotSelect, 'timeSlotError');
    return true;
  };

  const validateAddress = () => {
    const val = addressInput.value.trim();
    if (!val) {
      showError(addressInput, 'addressError', 'Service address is required.');
      return false;
    }
    if (val.length < 5) {
      showError(addressInput, 'addressError', 'Please enter a complete address.');
      return false;
    }
    clearError(addressInput, 'addressError');
    return true;
  };

  const validateConsent = () => {
    if (!consentCheckbox.checked) {
      showError(consentCheckbox, 'consentError', 'You must acknowledge this is a demo submission.');
      return false;
    }
    clearError(consentCheckbox, 'consentError');
    return true;
  };

  // Real-time listener attachments
  fullNameInput.addEventListener('input', validateFullName);
  fullNameInput.addEventListener('blur', validateFullName);

  emailInput.addEventListener('input', validateEmail);
  emailInput.addEventListener('blur', validateEmail);

  phoneInput.addEventListener('input', validatePhone);
  phoneInput.addEventListener('blur', validatePhone);

  serviceTypeSelect.addEventListener('change', validateServiceType);
  propertySizeSelect.addEventListener('change', validatePropertySize);
  bookingDateInput.addEventListener('change', validateBookingDate);
  timeSlotSelect.addEventListener('change', validateTimeSlot);

  addressInput.addEventListener('input', validateAddress);
  addressInput.addEventListener('blur', validateAddress);

  consentCheckbox.addEventListener('change', validateConsent);

  /* ==========================================================================
     8. Modal Handling
     ========================================================================== */
  const openModal = (data) => {
    // Populate summary rows
    modalSummaryBox.innerHTML = `
      <div class="summary-row">
        <span class="summary-label">Client Name:</span>
        <span class="summary-value">${escapeHTML(data.fullName)}</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">Email:</span>
        <span class="summary-value">${escapeHTML(data.email)}</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">Phone:</span>
        <span class="summary-value">${escapeHTML(data.phone)}</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">Service:</span>
        <span class="summary-value">${escapeHTML(data.service)}</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">Property Size:</span>
        <span class="summary-value">${escapeHTML(data.propertySize)}</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">Preferred Date:</span>
        <span class="summary-value">${escapeHTML(data.date)}</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">Time Window:</span>
        <span class="summary-value">${escapeHTML(data.timeSlot)}</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">Address:</span>
        <span class="summary-value">${escapeHTML(data.address)}</span>
      </div>
    `;

    confirmationModal.classList.add('is-open');
    confirmationModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    confirmationModal.classList.remove('is-open');
    confirmationModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  modalCloseBtn.addEventListener('click', closeModal);
  modalOkBtn.addEventListener('click', closeModal);

  // Click on modal background backdrop to dismiss
  confirmationModal.addEventListener('click', (e) => {
    if (e.target === confirmationModal) {
      closeModal();
    }
  });

  // Basic HTML entity sanitization helper for preview safety
  function escapeHTML(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /* ==========================================================================
     9. Form Submission Handling
     ========================================================================== */
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Run all validations
    const isNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isServiceValid = validateServiceType();
    const isSizeValid = validatePropertySize();
    const isDateValid = validateBookingDate();
    const isTimeValid = validateTimeSlot();
    const isAddressValid = validateAddress();
    const isConsentValid = validateConsent();

    const isFormValid =
      isNameValid &&
      isEmailValid &&
      isPhoneValid &&
      isServiceValid &&
      isSizeValid &&
      isDateValid &&
      isTimeValid &&
      isAddressValid &&
      isConsentValid;

    if (!isFormValid) {
      formErrorBanner.style.display = 'flex';
      // Find first error and scroll to it
      const firstErrorGroup = bookingForm.querySelector('.form-group.has-error');
      if (firstErrorGroup) {
        firstErrorGroup.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const inputToFocus = firstErrorGroup.querySelector('input, select, textarea');
        if (inputToFocus) inputToFocus.focus();
      }
      return;
    }

    // Hide error banner if previously visible
    formErrorBanner.style.display = 'none';

    // Collect submission summary data
    const formData = {
      fullName: fullNameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      service: serviceTypeSelect.value,
      propertySize: propertySizeSelect.value,
      date: bookingDateInput.value,
      timeSlot: timeSlotSelect.value,
      address: addressInput.value.trim(),
      notes: document.getElementById('notes').value.trim(),
    };

    // Simulate realistic asynchronous submission
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline-flex';
    submitBtn.disabled = true;

    setTimeout(() => {
      // Restore button state
      btnText.style.display = 'inline-flex';
      btnLoading.style.display = 'none';
      submitBtn.disabled = false;

      // Show the confirmation popup
      openModal(formData);

      // Reset form fields
      bookingForm.reset();
      setMinimumBookingDate();
    }, 750);
  });
});

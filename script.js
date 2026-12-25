/* ==========================================================================
   Gupta's Dentistree — Homepage Interactions
   Sticky header, mobile nav, Treatments dropdown, testimonial carousel
   with touch swipe, appointment modal validation, and reveal animations.
   ========================================================================== */

(() => {
  'use strict';

  /* 1. Sticky Header Elevation on Scroll + Shared Clinic Timing Strip */
  const header = document.getElementById('site-header');
  if (header && !header.querySelector('.header-topbar')) {
    const topbar = document.createElement('div');
    topbar.className = 'header-topbar';
    topbar.innerHTML =
      '<div class="container header-topbar-inner">' +
        '<span class="header-topbar-item header-topbar-hours">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>' +
          '</svg>' +
          '<span>Mon&ndash;Sat: 09:30 AM &ndash; 01:30 PM &middot; 05:00 PM &ndash; 09:00 PM</span>' +
        '</span>' +
        '<a href="tel:+919828625984" class="header-topbar-item header-topbar-phone" aria-label="Call Gupta\'s Dentistree at +91 98286 25984">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>' +
          '</svg>' +
          '<span>+91 98286 25984</span>' +
        '</a>' +
      '</div>';
    header.prepend(topbar);
  }
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* 2. Mobile Navigation Drawer */
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');

  const closeMobileNav = () => {
    if (!mobileBtn || !mainNav) return;
    mobileBtn.setAttribute('aria-expanded', 'false');
    mobileBtn.setAttribute('aria-label', 'Open menu');
    mainNav.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  if (mobileBtn && mainNav) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileBtn.getAttribute('aria-expanded') === 'true';
      mobileBtn.setAttribute('aria-expanded', String(!isOpen));
      mobileBtn.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
      mainNav.classList.toggle('is-open', !isOpen);
      document.body.style.overflow = !isOpen ? 'hidden' : '';
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 1024) closeMobileNav();
      });
    });
  }

  /* 3. Treatments Dropdown (continuous hover + close delay, keyboard focus, mobile tap) */
  const dropdownItem = document.querySelector('.nav-item-dropdown');
  const dropdownToggle = document.getElementById('treatments-toggle');
  let dropdownCloseTimer = null;
  const isDesktopHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches && window.innerWidth > 1024;

  const clearDropdownTimer = () => {
    if (dropdownCloseTimer) {
      clearTimeout(dropdownCloseTimer);
      dropdownCloseTimer = null;
    }
  };

  const setDropdown = (open) => {
    if (!dropdownItem || !dropdownToggle) return;
    clearDropdownTimer();
    dropdownItem.classList.toggle('is-open', open);
    dropdownToggle.setAttribute('aria-expanded', String(open));
  };

  const scheduleDropdownClose = () => {
    clearDropdownTimer();
    dropdownCloseTimer = setTimeout(() => {
      setDropdown(false);
    }, 180);
  };

  if (dropdownToggle && dropdownItem) {
    // Desktop hover across trigger + dropdown panel as one continuous area
    dropdownItem.addEventListener('mouseenter', () => {
      if (isDesktopHover()) setDropdown(true);
    });
    dropdownItem.addEventListener('mouseleave', () => {
      if (isDesktopHover()) scheduleDropdownClose();
    });

    // Keyboard accessibility: open on focusin, close when focus leaves wrapper
    dropdownItem.addEventListener('focusin', () => {
      if (window.innerWidth > 1024) setDropdown(true);
    });
    dropdownItem.addEventListener('focusout', (e) => {
      if (window.innerWidth > 1024) {
        const next = e.relatedTarget;
        if (!next || !dropdownItem.contains(next)) {
          scheduleDropdownClose();
        }
      }
    });

    // Click/tap toggle (works seamlessly on mobile, touch, and keyboard Enter/Space)
    dropdownToggle.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = dropdownItem.classList.contains('is-open');
      setDropdown(!isOpen);
    });

    document.addEventListener('click', (e) => {
      if (!dropdownItem.contains(e.target)) setDropdown(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const wasInside = dropdownItem.contains(document.activeElement);
        setDropdown(false);
        closeMobileNav();
        closeModal();
        if (wasInside) dropdownToggle.focus();
      }
    });
  }

  /* 4. Active Nav Link on Scroll */
  const navLinks = Array.from(document.querySelectorAll('.nav-list > li > a[href^="#"]'));
  const observedSections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (observedSections.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    observedSections.forEach((sec) => spy.observe(sec));
  }

  /* 5. Testimonial Carousel (buttons, dots, keyboard, touch swipe) */
  const track = document.getElementById('carousel-track');
  const viewport = document.getElementById('carousel-viewport');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const dotsContainer = document.getElementById('carousel-dots');

  if (track && viewport && dotsContainer) {
    const slides = Array.from(track.children);
    let current = 0;

    // Build pagination dots
    const dots = slides.map((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot' + (idx === 0 ? ' is-active' : '');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Show review ${idx + 1} of ${slides.length}`);
      dot.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      dot.addEventListener('click', () => goTo(idx));
      dotsContainer.appendChild(dot);
      return dot;
    });

    const goTo = (index) => {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((dot, idx) => {
        const active = idx === current;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', String(active));
      });
    };

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));

    // Touch swipe support
    let startX = 0;
    let deltaX = 0;
    let isDragging = false;

    viewport.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      deltaX = 0;
      isDragging = true;
    }, { passive: true });

    viewport.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      deltaX = e.touches[0].clientX - startX;
    }, { passive: true });

    viewport.addEventListener('touchend', () => {
      if (!isDragging) return;
      isDragging = false;
      if (Math.abs(deltaX) > 45) {
        goTo(deltaX < 0 ? current + 1 : current - 1);
      }
      deltaX = 0;
    });
  }

  /* 6. Subtle Scroll-Reveal Animations (never delays above-the-fold visibility) */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-hidden');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 1.02) {
        el.classList.add('is-hidden');
        revObs.observe(el);
      }
    });
  }

  /* 7. Appointment Modal & Client-Side Form Validation */
  const modal = document.getElementById('appointment-modal');
  const form = document.getElementById('appointment-form');
  const statusEl = document.getElementById('form-status');
  const dateInput = document.getElementById('appt-date');
  let lastFocused = null;

  // Set minimum date to today
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  const openModal = () => {
    if (!modal) return;
    lastFocused = document.activeElement;
    closeMobileNav();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const firstInput = modal.querySelector('input, select, button.modal-close');
    if (firstInput) firstInput.focus();
  };

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  document.querySelectorAll('[data-open-modal="appointment-modal"]').forEach((btn) => {
    btn.addEventListener('click', openModal);
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeModal);
  });

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  const setFieldError = (inputId, errId, message) => {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errId);
    if (err) err.textContent = message;
    if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
  };

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (statusEl) statusEl.textContent = '';

      const name = document.getElementById('appt-name').value.trim();
      const phone = document.getElementById('appt-phone').value.trim();
      const date = document.getElementById('appt-date').value;
      const time = document.getElementById('appt-time').value;
      const treatment = document.getElementById('appt-treatment').value;

      let valid = true;

      if (name.length < 2) {
        setFieldError('appt-name', 'err-name', 'Please enter your full name.');
        valid = false;
      } else {
        setFieldError('appt-name', 'err-name', '');
      }

      const digits = phone.replace(/\D/g, '');
      if (digits.length < 10) {
        setFieldError('appt-phone', 'err-phone', 'Please enter a valid 10-digit phone number.');
        valid = false;
      } else {
        setFieldError('appt-phone', 'err-phone', '');
      }

      if (!date) {
        setFieldError('appt-date', 'err-date', 'Please choose a preferred date.');
        valid = false;
      } else {
        setFieldError('appt-date', 'err-date', '');
      }

      if (!time) {
        setFieldError('appt-time', 'err-time', 'Please select a preferred time slot.');
        valid = false;
      } else {
        setFieldError('appt-time', 'err-time', '');
      }

      if (!valid) return;

      const msg = [
        `Hello Gupta's Dentistree, I would like to book an appointment.`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Treatment: ${treatment}`,
        `Preferred Date: ${date}`,
        `Preferred Time: ${time}`
      ].join('\n');

      const waUrl = `https://wa.me/919828625984?text=${encodeURIComponent(msg)}`;
      if (statusEl) {
        statusEl.textContent = 'Opening WhatsApp with your appointment request...';
      }
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });

    // Clear individual field errors as user types/changes
    [
      ['appt-name', 'err-name'],
      ['appt-phone', 'err-phone'],
      ['appt-date', 'err-date'],
      ['appt-time', 'err-time']
    ].forEach(([inputId, errId]) => {
      const el = document.getElementById(inputId);
      if (el) {
        el.addEventListener('input', () => setFieldError(inputId, errId, ''));
        el.addEventListener('change', () => setFieldError(inputId, errId, ''));
      }
    });
  }

  /* 6. Shared Sitewide Floating "WhatsApp Clinic" Button */
  if (!document.querySelector('.wa-float-btn') && !document.querySelector('a[aria-label*="on WhatsApp"].fixed')) {
    const waBtn = document.createElement('a');
    waBtn.className = 'wa-float-btn';
    waBtn.href = "https://wa.me/919828625984?text=Hello%20Gupta's%20Dentistree%2C%20I%20would%20like%20to%20enquire%20about%20a%20dental%20consultation.";
    waBtn.target = '_blank';
    waBtn.rel = 'noopener noreferrer';
    waBtn.setAttribute('aria-label', "Chat with Gupta's Dentistree on WhatsApp (+91 98286 25984)");
    waBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>' +
        '<path d="M12.004 2C6.486 2 2 6.486 2 12.004c0 1.762.46 3.483 1.335 5.002L2 22l5.121-1.319a9.95 9.95 0 0 0 4.883 1.278h.004c5.518 0 10.004-4.486 10.004-10.004C22.012 6.486 17.522 2 12.004 2zm0 18.273h-.003a8.29 8.29 0 0 1-4.228-1.158l-.303-.18-3.04.783.812-2.963-.197-.314a8.282 8.282 0 0 1-1.268-4.437c0-4.576 3.724-8.3 8.3-8.3 2.216 0 4.299.864 5.866 2.431a8.243 8.243 0 0 1 2.429 5.869c0 4.576-3.724 8.269-8.368 8.269z"/>' +
      '</svg>' +
      '<span>WhatsApp Clinic</span>';
    document.body.appendChild(waBtn);
  }
})();

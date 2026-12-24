/* ==========================================================================
   Gupta's Dentistree — Homepage Interactions
   Sticky header, mobile nav, Treatments dropdown, testimonial carousel
   with touch swipe, appointment modal validation, and reveal animations.
   ========================================================================== */

(() => {
  'use strict';

  /* 1. Sticky Header Elevation on Scroll */
  const header = document.getElementById('site-header');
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

  /* 3. Treatments Dropdown Toggle (click/keyboard + click-outside) */
  const dropdownItem = document.querySelector('.nav-item-dropdown');
  const dropdownToggle = document.getElementById('treatments-toggle');

  const setDropdown = (open) => {
    if (!dropdownItem || !dropdownToggle) return;
    dropdownItem.classList.toggle('is-open', open);
    dropdownToggle.setAttribute('aria-expanded', String(open));
  };

  if (dropdownToggle && dropdownItem) {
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
        setDropdown(false);
        closeMobileNav();
        closeModal();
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
})();

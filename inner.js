/* ==========================================================================
   Gupta's Dentistree — Inner Page Interactions
   FAQ accordions, gallery lightbox, blog search/filter, and inline form validation.
   ========================================================================== */

(() => {
  'use strict';

  /* 1. Accessible FAQ Accordion */
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item ? item.querySelector('.faq-answer') : null;
      if (!item || !answer) return;

      const isOpen = item.classList.contains('is-open');

      // Toggle clicked item
      item.classList.toggle('is-open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
      answer.style.maxHeight = !isOpen ? `${answer.scrollHeight}px` : '0px';
    });
  });

  // Update open FAQ max-heights on resize
  window.addEventListener('resize', () => {
    document.querySelectorAll('.faq-item.is-open .faq-answer').forEach((ans) => {
      ans.style.maxHeight = `${ans.scrollHeight}px`;
    });
  });

  /* 2. Gallery Lightbox with Keyboard & Arrow Navigation */
  const galleryItems = Array.from(document.querySelectorAll('[data-lightbox-src]'));
  const lightbox = document.getElementById('gallery-lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-caption');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');
  const lbClose = document.getElementById('lightbox-close');

  if (galleryItems.length && lightbox && lbImg && lbCap) {
    let activeIdx = 0;
    let triggerEl = null;

    const showSlide = (idx) => {
      activeIdx = (idx + galleryItems.length) % galleryItems.length;
      const item = galleryItems[activeIdx];
      lbImg.src = item.getAttribute('data-lightbox-src') || '';
      lbImg.alt = item.getAttribute('data-lightbox-alt') || '';
      lbCap.textContent = item.getAttribute('data-lightbox-alt') || '';
    };

    const openLb = (idx, el) => {
      triggerEl = el;
      showSlide(idx);
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      if (lbClose) lbClose.focus();
    };

    const closeLb = () => {
      if (lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.style.overflow = '';
      if (triggerEl && typeof triggerEl.focus === 'function') triggerEl.focus();
    };

    galleryItems.forEach((item, idx) => {
      item.addEventListener('click', () => openLb(idx, item));
    });

    if (lbClose) lbClose.addEventListener('click', closeLb);
    if (lbPrev) lbPrev.addEventListener('click', () => showSlide(activeIdx - 1));
    if (lbNext) lbNext.addEventListener('click', () => showSlide(activeIdx + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLb();
    });

    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') showSlide(activeIdx - 1);
      if (e.key === 'ArrowRight') showSlide(activeIdx + 1);
    });
  }

  /* 3. Blog Search Filter */
  const blogSearch = document.getElementById('blog-search-input');
  const blogCards = Array.from(document.querySelectorAll('[data-blog-card]'));
  const blogEmpty = document.getElementById('blog-empty-state');

  if (blogSearch && blogCards.length) {
    blogSearch.addEventListener('input', () => {
      const q = blogSearch.value.trim().toLowerCase();
      let visible = 0;
      blogCards.forEach((card) => {
        const text = (card.textContent || '').toLowerCase();
        const show = !q || text.includes(q);
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (blogEmpty) blogEmpty.hidden = visible > 0;
    });
  }

  /* 4. Inline Contact & Appointment Page Forms (WhatsApp Handoff + Clear Backend Note) */
  document.querySelectorAll('[data-whatsapp-form]').forEach((form) => {
    const statusEl = form.querySelector('.form-status');
    const dateInput = form.querySelector('input[type="date"]');
    if (dateInput) {
      const now = new Date();
      const mm = String(now.getMonth() + 1).padStart(2, '0');
      const dd = String(now.getDate()).padStart(2, '0');
      dateInput.min = `${now.getFullYear()}-${mm}-${dd}`;
    }

    const setErr = (field, msg) => {
      const err = form.querySelector(`[data-err-for="${field.id}"]`);
      if (err) err.textContent = msg;
      field.setAttribute('aria-invalid', msg ? 'true' : 'false');
    };

    form.querySelectorAll('input, select, textarea').forEach((el) => {
      el.addEventListener('input', () => setErr(el, ''));
      el.addEventListener('change', () => setErr(el, ''));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (statusEl) statusEl.textContent = '';

      // Honeypot spam check
      const trap = form.querySelector('input[name="website"]');
      if (trap && trap.value.trim()) return;

      let valid = true;
      const lines = [`Hello Gupta's Dentistree (${form.getAttribute('data-form-label') || 'Website Enquiry'})`];

      form.querySelectorAll('input, select, textarea').forEach((field) => {
        if (field.name === 'website') return;
        const val = field.value.trim();
        if (field.required && !val) {
          setErr(field, 'This field is required.');
          valid = false;
          return;
        }
        if (field.type === 'tel' && val) {
          const digits = val.replace(/\D/g, '');
          if (digits.length < 10) {
            setErr(field, 'Please enter a valid 10-digit phone number.');
            valid = false;
            return;
          }
        }
        if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          setErr(field, 'Please enter a valid email address.');
          valid = false;
          return;
        }
        if (val) {
          const label = form.querySelector(`label[for="${field.id}"]`);
          const labelText = label ? label.textContent.replace('*', '').trim() : field.name;
          lines.push(`${labelText}: ${val}`);
        }
      });

      if (!valid) return;

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn && submitBtn.dataset.cooldown === '1') return;

      const waUrl = `https://wa.me/919828625984?text=${encodeURIComponent(lines.join('\n'))}`;
      if (statusEl) {
        statusEl.textContent = 'Opening WhatsApp with your pre-filled enquiry. Please press Send in WhatsApp—this static form does not store or confirm appointments automatically. You may also call +91 98286 25984.';
      }
      if (submitBtn) {
        submitBtn.dataset.cooldown = '1';
        submitBtn.disabled = true;
        setTimeout(() => {
          submitBtn.dataset.cooldown = '0';
          submitBtn.disabled = false;
        }, 4000);
      }
      const popup = window.open(waUrl, '_blank', 'noopener,noreferrer');
      if (!popup && statusEl) {
        statusEl.textContent = 'Pop-up blocked. Please use the floating WhatsApp Clinic button, call +91 98286 25984, or email drajaygupta3@gmail.com to send your enquiry.';
      }
    });
  });
})();

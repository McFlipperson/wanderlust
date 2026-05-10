/* ============================================================
   THE WANDER NEST — MAIN JAVASCRIPT
   ============================================================ */

/* ── 1. NAV SCROLL EFFECT ────────────────────────────────── */
(function initNav() {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;

  function updateNav() {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();
})();

/* ── 2. MOBILE MENU ──────────────────────────────────────── */
(function initMobileMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const drawer = document.querySelector('.nav-drawer');
  if (!toggle || !drawer) return;

  toggle.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
    toggle.setAttribute('aria-expanded', isOpen);
  });

  // Close on link click
  drawer.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggle.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
})();

/* ── 3. HERO SLIDESHOW (KEN BURNS) ───────────────────────── */
(function initHeroSlideshow() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  if (slides.length < 2) return;

  let current  = 0;
  let timer    = null;
  const DELAY  = 7000; // ms per slide

  function goTo(index) {
    // Remove active from current
    slides[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');

    current = (index + slides.length) % slides.length;

    slides[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  }

  function next() { goTo(current + 1); }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(next, DELAY);
  }

  // Dot click controls
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goTo(i);
      startTimer();
    });
  });

  // Keyboard controls when hero is in viewport
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { next(); startTimer(); }
    if (e.key === 'ArrowLeft')  { goTo(current - 1); startTimer(); }
  });

  // Init
  slides[0].classList.add('active');
  if (dots[0]) dots[0].classList.add('active');
  startTimer();
})();

/* ── 4. SCROLL REVEAL ────────────────────────────────────── */
(function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
})();

/* ── 5. FAQ ACCORDION ────────────────────────────────────── */
(function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      // Close all siblings (optional — remove for multi-open)
      btn.closest('.faq-list')
         ?.querySelectorAll('.faq-item.open')
         .forEach(el => el.classList.remove('open'));

      if (!isOpen) item.classList.add('open');
    });
  });
})();

/* ── 6. GALLERY LIGHTBOX ─────────────────────────────────── */
(function initLightbox() {
  const lightbox = document.querySelector('.lightbox');
  if (!lightbox) return;

  const lightboxImg  = lightbox.querySelector('.lightbox-img');
  const closeBtn     = lightbox.querySelector('.lightbox-close');
  const prevBtn      = lightbox.querySelector('.lightbox-prev');
  const nextBtn      = lightbox.querySelector('.lightbox-next');
  const galleryItems = () => [...document.querySelectorAll('.gallery-item[data-src]')];

  let currentIndex = 0;

  function open(index) {
    const items = galleryItems();
    if (!items.length) return;
    currentIndex = ((index % items.length) + items.length) % items.length;
    lightboxImg.src = items[currentIndex].dataset.src;
    lightboxImg.alt = items[currentIndex].dataset.alt || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  }

  function prev() { open(currentIndex - 1); }
  function next() { open(currentIndex + 1); }

  // Attach openers to gallery items
  document.querySelectorAll('.gallery-item[data-src]').forEach((item, i) => {
    item.addEventListener('click', () => open(i));
  });

  closeBtn?.addEventListener('click', close);
  prevBtn?.addEventListener('click', prev);
  nextBtn?.addEventListener('click', next);

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')      close();
    if (e.key === 'ArrowLeft')   prev();
    if (e.key === 'ArrowRight')  next();
  });
})();

/* ── 7. GALLERY FILTER ───────────────────────────────────── */
(function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items      = document.querySelectorAll('.gallery-item');
  if (!filterBtns.length || !items.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      items.forEach(item => {
        const show = filter === 'all' || item.dataset.category === filter;
        item.style.display = show ? '' : 'none';
      });
    });
  });
})();

/* ── 8. THINGS-TO-DO TABS ────────────────────────────────── */
(function initTabs() {
  const tabs   = document.querySelectorAll('.things-tab');
  const panels = document.querySelectorAll('.things-panel');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.querySelector(tab.dataset.target);
      if (target) target.classList.add('active');
    });
  });
})();

/* ── 9. BOOKING FORM PLACEHOLDER ─────────────────────────── */
(function initBookingForm() {
  const form    = document.querySelector('.booking-form');
  const success = document.querySelector('.booking-success');
  if (!form) return;

  // Auto-set min dates
  const checkin  = form.querySelector('#checkin');
  const checkout = form.querySelector('#checkout');
  if (checkin && checkout) {
    const today = new Date().toISOString().split('T')[0];
    checkin.min  = today;
    checkout.min = today;

    checkin.addEventListener('change', () => {
      checkout.min = checkin.value;
      if (checkout.value && checkout.value < checkin.value) {
        checkout.value = '';
      }
    });
  }

  form.addEventListener('submit', e => {
    e.preventDefault();

    // Minimal validation
    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = '#c0392b';
        valid = false;
        field.addEventListener('input', () => {
          field.style.borderColor = '';
        }, { once: true });
      }
    });
    if (!valid) return;

    // Show success
    form.style.display = 'none';
    if (success) {
      success.classList.add('visible');
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
})();

/* ── 10. CONTACT FORM PLACEHOLDER ────────────────────────── */
(function initContactForm() {
  const form    = document.querySelector('.contact-form');
  const success = document.querySelector('.contact-success');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = '#c0392b';
        valid = false;
        field.addEventListener('input', () => field.style.borderColor = '', { once: true });
      }
    });
    if (!valid) return;

    form.style.display = 'none';
    if (success) {
      success.classList.add('visible');
    }
  });
})();

/* ── 11. ACTIVE NAV LINK ─────────────────────────────────── */
(function setActiveNav() {
  const path  = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-drawer a').forEach(a => {
    const href = a.getAttribute('href')?.split('/').pop() || 'index.html';
    if (href === path) a.classList.add('active');
  });
})();

/* ── 12. SMOOTH ANCHOR SCROLLING ─────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement)
                   .getPropertyValue('--nav-h')) || 80;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

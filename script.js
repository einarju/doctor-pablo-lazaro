/* ============================================
   DR. PABLO LÁZARO OCHAITA — DERMATÓLOGO
   script.js — Interactions & Animations
   ============================================ */

(function () {
  'use strict';

  /* ─── NAVBAR SCROLL STATE ────────────────────── */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // run on load in case page is already scrolled

  /* ─── MOBILE MENU ─────────────────────────────── */
  const burger      = document.getElementById('burger');
  const mobilePanel = document.getElementById('mobileNavPanel');
  const overlay     = document.getElementById('mobileOverlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-nav-cta .btn');

  function openMenu() {
    burger.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    mobilePanel.classList.add('open');
    overlay.classList.add('visible');
    overlay.setAttribute('aria-hidden', 'false');
    mobilePanel.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
  }

  function closeMenu() {
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    mobilePanel.classList.remove('open');
    overlay.classList.remove('visible');
    overlay.setAttribute('aria-hidden', 'true');
    mobilePanel.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
  }

  burger.addEventListener('click', function () {
    const isOpen = mobilePanel.classList.contains('open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close on overlay click
  overlay.addEventListener('click', closeMenu);

  // Close on mobile nav link click + restore body overflow
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobilePanel.classList.contains('open')) {
      closeMenu();
      burger.focus();
    }
  });

  /* ─── SMOOTH SCROLL FOR ANCHOR LINKS ─────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const navHeight = navbar ? navbar.offsetHeight : 0;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });

  /* ─── SCROLL-TRIGGERED FADE-IN ANIMATIONS ───── */
  const fadeElements = document.querySelectorAll('.fade-up');

  if ('IntersectionObserver' in window && fadeElements.length > 0) {
    const observerOptions = {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    };

    const fadeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          fadeObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    fadeElements.forEach(function (el) {
      fadeObserver.observe(el);
    });
  } else {
    // Fallback: make all elements visible immediately
    fadeElements.forEach(function (el) {
      el.classList.add('in-view');
    });
  }

  /* ─── ACTIVE NAV LINK ON SCROLL ──────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links .nav-link');

  function updateActiveNavLink() {
    const scrollPos = window.scrollY + navbar.offsetHeight + 60;

    sections.forEach(function (section) {
      const top    = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id     = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });

  /* ─── PHONE LINK TRACKING (optional analytics hook) ── */
  document.querySelectorAll('a[href^="tel:"]').forEach(function (el) {
    el.addEventListener('click', function () {
      // Hook for analytics if needed: e.g. gtag('event', 'phone_click')
      if (typeof gtag === 'function') {
        gtag('event', 'phone_click', {
          event_category: 'contact',
          event_label: this.getAttribute('href'),
        });
      }
    });
  });

})();

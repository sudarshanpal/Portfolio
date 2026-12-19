/**
 * Portfolio site interactions
 * - Sticky header state
 * - Mobile navigation toggle
 * - Contact form mailto handler
 * - Footer year
 */
(function () {
  'use strict';

  // Header scroll state
  const header = document.getElementById('site-header');
  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // Mobile nav toggle
  const toggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  function closeMenu() {
    if (!toggle || !navLinks) return;
    toggle.classList.remove('active');
    navLinks.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }

  function openMenu() {
    if (!toggle || !navLinks) return;
    toggle.classList.add('active');
    navLinks.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
  }

  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.contains('open');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close menu when a nav link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu();
      });
    });

    // Close menu on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeMenu();
        toggle.focus();
      }
    });

    // Reset menu state when resizing to desktop
    let resizeTimer;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        if (window.innerWidth > 768) {
          closeMenu();
        }
      }, 100);
    });
  }

  // Contact form: compose a mailto link (no backend required)
  const form = document.getElementById('contact-form');
  const note = document.getElementById('form-note');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = (form.elements['name'].value || '').trim();
      const email = (form.elements['email'].value || '').trim();
      const subjectInput = (form.elements['subject'].value || '').trim();
      const message = (form.elements['message'].value || '').trim();

      if (!name || !email || !message) {
        showNote('Please fill in your name, email, and message.', 'error');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showNote('Please enter a valid email address.', 'error');
        return;
      }

      const subject = subjectInput || 'Portfolio inquiry from ' + name;
      const body = [
        'Hi Sudarshan,',
        '',
        message,
        '',
        '—',
        name,
        email
      ].join('\n');

      const mailto = 'mailto:sudarshanpal1996@gmail.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);

      // Provide feedback and open the user's mail client
      showNote('Opening your email client...', 'success');
      window.location.href = mailto;
    });
  }

  function showNote(message, type) {
    if (!note) return;
    note.textContent = message;
    note.className = 'form-note ' + (type || '');
  }

  // Footer year
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Smooth-scroll fallback for browsers that ignore CSS smooth-scroll on some anchors
  // (CSS handles most cases; this also respects reduced-motion preference)
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced) {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const target = document.querySelector(targetId);
        if (!target) return;
        e.preventDefault();
        const headerOffset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
        // Update hash without jumping
        history.pushState(null, '', targetId);
      });
    });
  }
})();

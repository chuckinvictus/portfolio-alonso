/* ============================================
   main.js — Portfolio interactions & theme
============================================ */

(function () {
  'use strict';

  /* ------------------------------------------
     THEME TOGGLE (Dark / Light)
  ------------------------------------------ */
  const themeToggle = document.getElementById('themeToggle');
  const htmlEl = document.documentElement;

  // Restore saved preference or respect OS preference
  function getPreferredTheme() {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
  }

  applyTheme(getPreferredTheme());

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const current = htmlEl.getAttribute('data-theme') || 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // Listen for OS theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    if (!localStorage.getItem('theme')) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  /* ------------------------------------------
     MOBILE NAVIGATION TOGGLE
  ------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      navToggle.classList.toggle('active');
      nav.classList.toggle('open');
      const isOpen = nav.classList.contains('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close nav when a link is clicked
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('active');
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ------------------------------------------
     SCROLL REVEAL (IntersectionObserver)
  ------------------------------------------ */
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    document.querySelectorAll('.reveal').forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // If reduced motion, just show everything
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ------------------------------------------
     SMOOTH SCROLL FOR ANCHOR LINKS
  ------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ------------------------------------------
     CUSTOM CURSOR DOT (desktop only)
  ------------------------------------------ */
  var cursorDot = document.getElementById('cursorDot');

  if (cursorDot && window.matchMedia('(pointer: fine)').matches) {
    cursorDot.style.display = 'block';

    document.addEventListener('mousemove', function (e) {
      cursorDot.style.left = (e.clientX - 6) + 'px';
      cursorDot.style.top = (e.clientY - 6) + 'px';
    });

    var interactiveEls = document.querySelectorAll(
      'a, button, .hero-cta, .contact-btn, .project-card, .skill-card, nav a, .theme-toggle'
    );

    interactiveEls.forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        cursorDot.style.transform = 'scale(2.5)';
        cursorDot.style.background = 'var(--lime)';
      });
      el.addEventListener('mouseleave', function () {
        cursorDot.style.transform = 'scale(1)';
        cursorDot.style.background = 'var(--pink)';
      });
    });
  }

  /* ------------------------------------------
     CARD TILT EFFECT (desktop only)
  ------------------------------------------ */
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.project-card, .about-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var centerX = rect.width / 2;
        var centerY = rect.height / 2;
        var rotateX = ((y - centerY) / centerY) * -3;
        var rotateY = ((x - centerX) / centerX) * 3;

        card.style.transform =
          'perspective(600px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translate(3px, 3px)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------
     TYPEWRITER EFFECT (hero label)
  ------------------------------------------ */
  var heroLabel = document.querySelector('.hero-label');
  if (heroLabel && !prefersReducedMotion) {
    var originalText = heroLabel.textContent;
    heroLabel.textContent = '';
    var i = 0;

    function typeWriter() {
      if (i < originalText.length) {
        heroLabel.textContent += originalText.charAt(i);
        i++;
        setTimeout(typeWriter, 55);
      }
    }

    setTimeout(typeWriter, 500);
  }

  /* ------------------------------------------
     RANDOMIZE ABOUT STICKER EMOJI
  ------------------------------------------ */
  var stickers = ['🚀', '💡', '⚡', '🔥', '✨', '🎯', '💎', '🌟'];
  var stickerEl = document.querySelector('.about-card .sticker');
  if (stickerEl) {
    stickerEl.textContent = stickers[Math.floor(Math.random() * stickers.length)];
  }

})();

(function () {
  'use strict';

  /* ------------------------------------------
     THEME TOGGLE (Dark / Light)
  ------------------------------------------ */
  var themeToggle = document.getElementById('themeToggle');
  var htmlEl = document.documentElement;

  function getPreferredTheme() {
    var saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    htmlEl.setAttribute('data-bs-theme', theme);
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
      var current = htmlEl.getAttribute('data-theme') || 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    if (!localStorage.getItem('theme')) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  /* ------------------------------------------
     BOOTSTRAP TOOLTIPS INITIALIZATION
  ------------------------------------------ */
  var tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  tooltipTriggerList.forEach(function (tooltipTriggerEl) {
    new bootstrap.Tooltip(tooltipTriggerEl);
  });

  /* ------------------------------------------
     CLOSE OFFCANVAS ON NAV LINK CLICK
  ------------------------------------------ */
  var offcanvasEl = document.getElementById('navOffcanvas');
  if (offcanvasEl) {
    var bsOffcanvas = bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl);
    offcanvasEl.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        bsOffcanvas.hide();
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
      'a, button, .hero-cta, .contact-btn, .project-card, .skill-card, .nav-link, .theme-toggle, .accordion-button, .carousel-arrow'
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
     RANDOMIZE ABOUT STICKER ICON
  ------------------------------------------ */
  var stickerIcons = [
    'ph-rocket-launch', 'ph-lightbulb', 'ph-lightning',
    'ph-fire', 'ph-sparkle', 'ph-target', 'ph-diamond', 'ph-star-four'
  ];
  var stickerEl = document.querySelector('.about-card .sticker i');
  if (stickerEl) {
    var randomIcon = stickerIcons[Math.floor(Math.random() * stickerIcons.length)];
    stickerEl.className = 'ph-bold ' + randomIcon;
  }

})();

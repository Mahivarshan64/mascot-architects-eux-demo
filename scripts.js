/* ============================================
   MASCOT ARCHITECT — Scripts
   ============================================ */

(function () {
  'use strict';

  // --- Navbar scroll behavior ---
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  // --- Mobile menu toggle ---
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Active nav link ---
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // --- Scroll reveal (Intersection Observer) ---
  var revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger');
  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  // --- Portfolio filter ---
  var filterBtns = document.querySelectorAll('.filter-btn');
  var portfolioItems = document.querySelectorAll('.portfolio-item');

  if (filterBtns.length > 0) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        var filter = btn.getAttribute('data-filter');

        portfolioItems.forEach(function (item) {
          if (filter === 'all' || item.getAttribute('data-category') === filter) {
            item.style.display = '';
            setTimeout(function () { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 50);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            setTimeout(function () { item.style.display = 'none'; }, 400);
          }
        });
      });
    });
  }

  // --- Lightbox ---
  var lightbox = document.querySelector('.lightbox');
  var lightboxImg = lightbox ? lightbox.querySelector('img') : null;
  var lightboxTitle = lightbox ? lightbox.querySelector('h4') : null;
  var lightboxCategory = lightbox ? lightbox.querySelector('span') : null;
  var lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;

  if (lightbox) {
    document.querySelectorAll('.portfolio-item').forEach(function (item) {
      item.addEventListener('click', function () {
        var img = item.querySelector('img');
        var title = item.querySelector('h4');
        var cat = item.querySelector('.portfolio-overlay span');
        if (img && lightboxImg) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt;
        }
        if (title && lightboxTitle) lightboxTitle.textContent = title.textContent;
        if (cat && lightboxCategory) lightboxCategory.textContent = cat.textContent;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  function closeLightbox() {
    if (lightbox) {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  // --- Contact form handling ---
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = contactForm.querySelector('[name="name"]');
      var email = contactForm.querySelector('[name="email"]');
      var projectType = contactForm.querySelector('[name="project_type"]');
      var budget = contactForm.querySelector('[name="budget"]');
      var message = contactForm.querySelector('[name="message"]');
      var formMessage = contactForm.querySelector('.form-message');

      // Validation
      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        showFormMessage(formMessage, 'Please fill in all required fields.', 'error');
        return;
      }

      if (!isValidEmail(email.value)) {
        showFormMessage(formMessage, 'Please enter a valid email address.', 'error');
        return;
      }

      // Build WhatsApp message
      var waMsg = 'Hello Mascot Architect!\n\n';
      waMsg += 'Name: ' + name.value.trim() + '\n';
      waMsg += 'Email: ' + email.value.trim() + '\n';
      if (projectType && projectType.value) waMsg += 'Project Type: ' + projectType.value + '\n';
      if (budget && budget.value) waMsg += 'Budget Range: ' + budget.value + '\n';
      waMsg += '\nMessage:\n' + message.value.trim();

      var waUrl = 'https://wa.me/919944274705?text=' + encodeURIComponent(waMsg);

      showFormMessage(formMessage, 'Redirecting to WhatsApp...', 'success');

      setTimeout(function () {
        window.open(waUrl, '_blank');
      }, 600);

      contactForm.reset();
    });
  }

  function showFormMessage(el, msg, type) {
    if (!el) return;
    el.textContent = msg;
    el.className = 'form-message ' + type;
    setTimeout(function () {
      el.className = 'form-message';
      el.textContent = '';
    }, 5000);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // --- Lazy load images ---
  if ('IntersectionObserver' in window) {
    var lazyImages = document.querySelectorAll('img[data-src]');
    var imageObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var img = entry.target;
          img.src = img.getAttribute('data-src');
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    }, { rootMargin: '100px' });

    lazyImages.forEach(function (img) {
      imageObserver.observe(img);
    });
  }

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Counter animation for stats ---
  var statNums = document.querySelectorAll('.stat-num');
  if (statNums.length > 0 && 'IntersectionObserver' in window) {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    statNums.forEach(function (num) {
      counterObserver.observe(num);
    });
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target)) return;
    var duration = 2000;
    var start = 0;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.floor(eased * target);
      el.innerHTML = current + '<span class="plus">+</span>';
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }

})();

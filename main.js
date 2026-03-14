/* ============================================
   VIBRITT — Dark Luxury Portfolio
   main.js — GSAP ScrollTrigger + Vanilla JS
   ============================================ */

(function () {
  'use strict';

  /* ------------------------------------------
     Wait for GSAP to load
  ------------------------------------------ */
  function init() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      setTimeout(init, 50);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    var introOverlay = document.getElementById('intro-overlay');

    if (introOverlay) {
      // Lock scroll during intro
      document.body.classList.add('intro-active');

      /* ----------------------------------------
         PHASE 1: CINEMATIC INTRO SEQUENCE
         Blurred bg → logo → tagline → blur out → site reveals
      ---------------------------------------- */
      var introTl = gsap.timeline({
      onComplete: function () {
        startSiteReveal();
      }
    });

    // 0ms → Dark screen visible
    // 300ms → Gold line scales in
    introTl.fromTo('#intro-line', {
      opacity: 0,
      scaleX: 0
    }, {
      opacity: 1,
      scaleX: 1,
      duration: 0.6,
      ease: 'power2.inOut'
    }, 0.3);

    // 600ms → Logo fades in and scales subtly
    introTl.fromTo('#intro-logo', {
      opacity: 0,
      y: 15,
      scale: 0.95
    }, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      ease: 'power4.out'
    }, 0.6);

    // 1200ms → Tagline fades in
    introTl.fromTo('#intro-tagline', {
      opacity: 0,
      y: 10
    }, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: 'power4.out'
    }, 1.2);

    // 2400ms → Hold + then fade everything out
    introTl.to('#intro-logo', {
      opacity: 0,
      y: -20,
      duration: 0.6,
      ease: 'power3.in'
    }, 2.6);

    introTl.to('#intro-tagline', {
      opacity: 0,
      y: -10,
      duration: 0.5,
      ease: 'power3.in'
    }, 2.6);

    introTl.to('#intro-line', {
      opacity: 0,
      scaleX: 0,
      duration: 0.4,
      ease: 'power2.in'
    }, 2.7);

    // 3200ms → Overlay fades out (blur lifts, reveals site)
    introTl.to('.intro-dark', {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.inOut'
    }, 3.2);

    introTl.to('.intro-bg img', {
      opacity: 0,
      filter: 'blur(0px) saturate(1)',
      duration: 1.0,
      ease: 'power2.inOut'
    }, 3.2);

    introTl.to('#intro-overlay', {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.inOut',
      delay: 0.2,
      onComplete: function () {
        document.getElementById('intro-overlay').classList.add('done');
        document.getElementById('intro-overlay').style.display = 'none';
      }
    }, 3.6);
    } else {
      initScrollReveals();
      initScrollTriggerAnimations();
    }

    /* ----------------------------------------
       PHASE 2: SITE REVEAL SEQUENCE
       Nav, hero eyebrow, headline, sub, cta
    ---------------------------------------- */
    function startSiteReveal() {
      document.body.classList.remove('intro-active');

      var siteTl = gsap.timeline({
        onComplete: function () {
          initScrollReveals();
          initScrollTriggerAnimations();
        }
      });

      // Nav fades in
      siteTl.to('#nav', {
        opacity: 1,
        duration: 0.6,
        ease: 'power4.out'
      }, 0);

      // Nav links stagger in
      siteTl.to('.nav-link', {
        opacity: 1,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power4.out'
      }, 0.2);

      // Hero eyebrow
      siteTl.fromTo('#hero-eyebrow', {
        opacity: 0,
        x: -20
      }, {
        opacity: 1,
        x: 0,
        duration: 0.7,
        ease: 'power4.out'
      }, 0.1);

      // Hero headline — word-by-word clip reveal
      siteTl.to('.hero-headline .word-inner', {
        y: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out'
      }, 0.3);

      // Sub-headline
      siteTl.fromTo('#hero-sub', {
        opacity: 0,
        y: 25
      }, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power4.out'
      }, 0.8);

      // CTA
      siteTl.fromTo('#hero-cta', {
        opacity: 0,
        y: 15
      }, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power4.out'
      }, 1.0);

      // Stats
      siteTl.fromTo('#hero-stats', {
        opacity: 0,
        y: 15
      }, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power4.out'
      }, 1.0);

      // Scroll hint
      siteTl.fromTo('#hero-scroll-hint', {
        opacity: 0,
        y: 10
      }, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power4.out'
      }, 1.2);
    }

    /* ----------------------------------------
       SCROLL REVEAL — IntersectionObserver
    ---------------------------------------- */
    function initScrollReveals() {
      var revealElements = document.querySelectorAll('.reveal');
      var goldLines = document.querySelectorAll('.gold-line-hr');

      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.15,
        rootMargin: '0px'
      });

      revealElements.forEach(function (el) {
        revealObserver.observe(el);
      });

      goldLines.forEach(function (el) {
        revealObserver.observe(el);
      });
    }

    /* ----------------------------------------
       SCROLL-TRIGGERED GSAP ANIMATIONS
    ---------------------------------------- */
    function initScrollTriggerAnimations() {
      // Service rows — gold accent line grows on scroll entry
      document.querySelectorAll('.service-row').forEach(function (row, index) {
        var goldLine = row.querySelector('.service-gold-line');
        if (goldLine) {
          gsap.to(goldLine, {
            width: '100%',
            duration: 0.6,
            ease: 'power2.inOut',
            delay: index * 0.1,
            scrollTrigger: {
              trigger: row,
              start: 'top 85%',
              once: true
            }
          });
        }
      });

      // Contact section — warm background on scroll entry
      ScrollTrigger.create({
        trigger: '#contact',
        start: 'top 70%',
        onEnter: function () {
          document.getElementById('contact').classList.add('warm');
        },
        onLeaveBack: function () {
          document.getElementById('contact').classList.remove('warm');
        }
      });

      // Hide scroll hint on scroll
      ScrollTrigger.create({
        trigger: '#marquee',
        start: 'top 90%',
        onEnter: function () {
          gsap.to('#hero-scroll-hint', {
            opacity: 0,
            duration: 0.4,
            ease: 'power2.out'
          });
        }
      });

      // Navbar floating island on scroll
      var navEl = document.getElementById('nav');
      if (navEl) {
        ScrollTrigger.create({
          start: 'top -100px',
          onUpdate: function(self) {
            if (self.progress > 0) {
              navEl.classList.add('nav-scrolled');
            } else {
              navEl.classList.remove('nav-scrolled');
            }
          }
        });
      }
    }

    /* ----------------------------------------
       MOBILE NAV HAMBURGER
    ---------------------------------------- */
    var hamburger = document.getElementById('nav-hamburger');
    var navLinks = document.getElementById('nav-links');

    if (hamburger && navLinks) {
      hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('open');
        navLinks.classList.toggle('open');
      });

      navLinks.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
          hamburger.classList.remove('open');
          navLinks.classList.remove('open');
        });
      });
    }

    /* ----------------------------------------
       SMOOTH SCROLL FOR ANCHOR LINKS
    ---------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (targetId === '#') return;
        var targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    /* ----------------------------------------
       CONTACT FORM VALIDATION
    ---------------------------------------- */
    var form = document.getElementById('contact-form');
    var formSuccess = document.getElementById('form-success');

    if (form) {
      var nameInput = document.getElementById('form-name');
      var emailInput = document.getElementById('form-email');
      var projectInput = document.getElementById('form-project');

      function isValidEmail(email) {
        var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
      }

      function showError(inputEl, errorId) {
        inputEl.classList.add('error');
        document.getElementById(errorId).classList.add('visible');
      }

      function clearError(inputEl, errorId) {
        inputEl.classList.remove('error');
        document.getElementById(errorId).classList.remove('visible');
      }

      emailInput.addEventListener('blur', function () {
        if (this.value.trim() !== '' && !isValidEmail(this.value.trim())) {
          showError(this, 'error-email');
        } else {
          clearError(this, 'error-email');
        }
      });

      nameInput.addEventListener('input', function () {
        clearError(this, 'error-name');
      });

      emailInput.addEventListener('input', function () {
        clearError(this, 'error-email');
      });

      projectInput.addEventListener('input', function () {
        clearError(this, 'error-project');
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var valid = true;

        if (nameInput.value.trim() === '') {
          showError(nameInput, 'error-name');
          valid = false;
        } else {
          clearError(nameInput, 'error-name');
        }

        if (emailInput.value.trim() === '' || !isValidEmail(emailInput.value.trim())) {
          showError(emailInput, 'error-email');
          valid = false;
        } else {
          clearError(emailInput, 'error-email');
        }

        if (projectInput.value.trim() === '') {
          showError(projectInput, 'error-project');
          valid = false;
        } else {
          clearError(projectInput, 'error-project');
        }

        if (valid) {
          // Disable button while sending
          var submitBtn = document.getElementById('form-submit');
          var originalBtnText = submitBtn.innerText;
          submitBtn.innerText = 'Sending...';
          submitBtn.disabled = true;

          var formData = new FormData(form);

          fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
          })
          .then(async (response) => {
            let json = await response.json();
            if (response.status == 200) {
              form.style.display = 'none';
              formSuccess.classList.add('visible');

               gsap.fromTo(formSuccess, {
                 opacity: 0,
                 y: 20
               }, {
                 opacity: 1,
                 y: 0,
                 duration: 0.6,
                 ease: 'power4.out'
               });
             } else {
               console.log(response);
               alert(json.message || "Something went wrong! Please try again.");
             }
          })
          .catch((error) => {
             console.log(error);
             alert("Something went wrong! Please try again.");
          })
          .finally(() => {
             submitBtn.innerText = originalBtnText;
             submitBtn.disabled = false;
          });
        }
      });
    }

    /* ----------------------------------------
       WORK CARD HOVER — touch-friendly
    ---------------------------------------- */
    document.querySelectorAll('.work-card').forEach(function (card) {
      card.addEventListener('mouseenter', function () {
        var overlay = this.querySelector('.work-card-overlay');
        if (overlay) {
          overlay.style.opacity = '1';
        }
      });
      card.addEventListener('mouseleave', function () {
        var overlay = this.querySelector('.work-card-overlay');
        if (overlay) {
          overlay.style.opacity = '';
        }
      });
    });

  }

  /* Start when DOM is ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

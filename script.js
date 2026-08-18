/* ============================================================
   DELUXE MAHAL — Premium Restaurant JavaScript
   ============================================================
   Vanilla JS • No Dependencies • Modern ES6+
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================
     UTILITY: Debounce
     ========================================================== */
  const debounce = (fn, delay = 10) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  };

  /* ==========================================================
     1. PRELOADER
     ========================================================== */
  const preloader = document.querySelector('.preloader');
  const hidePreloader = () => {
    if (preloader) {
      preloader.classList.add('hidden');
      document.body.classList.remove('no-scroll');
      // Trigger hero animation
      const hero = document.querySelector('.hero');
      if (hero) hero.classList.add('loaded');
    }
  };

  window.addEventListener('load', hidePreloader);
  // Fallback: hide after 2.5 seconds
  setTimeout(hidePreloader, 2500);

  /* ==========================================================
     2. STICKY NAVIGATION + HIDE ON SCROLL DOWN
     ========================================================== */
  const navbar = document.querySelector('.navbar');
  let lastScrollY = 0;
  let ticking = false;

  const handleNavScroll = () => {
    const currentScrollY = window.scrollY;
    const heroHeight = window.innerHeight;

    if (!navbar) return;

    // Scrolled state (background change)
    if (currentScrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Hide/show on scroll direction (only after hero)
    if (currentScrollY > heroHeight) {
      if (currentScrollY > lastScrollY && currentScrollY - lastScrollY > 10) {
        navbar.classList.add('nav-hidden');
      } else if (lastScrollY - currentScrollY > 10) {
        navbar.classList.remove('nav-hidden');
      }
    } else {
      navbar.classList.remove('nav-hidden');
    }

    lastScrollY = currentScrollY;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(handleNavScroll);
      ticking = true;
    }
  }, { passive: true });

  /* ==========================================================
     3. MOBILE MENU
     ========================================================== */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-menu .nav-link');
  const mobileCta = document.querySelector('.mobile-menu .btn');

  const toggleMobileMenu = () => {
    if (!hamburger || !mobileMenu) return;
    const isActive = hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.classList.toggle('no-scroll', isActive);
  };

  const closeMobileMenu = () => {
    if (!hamburger || !mobileMenu) return;
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
    document.body.classList.remove('no-scroll');
  };

  if (hamburger) {
    hamburger.addEventListener('click', toggleMobileMenu);
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  if (mobileCta) {
    mobileCta.addEventListener('click', closeMobileMenu);
  }

  /* ==========================================================
     4. SMOOTH SCROLLING
     ========================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      closeMobileMenu();

      const navHeight = navbar ? navbar.offsetHeight : 80;
      const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });

  /* ==========================================================
     5. ACTIVE NAV LINK HIGHLIGHTING
     ========================================================== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu .nav-link, .mobile-menu .nav-link');

  const highlightNav = () => {
    const scrollY = window.scrollY + 150;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', debounce(highlightNav, 50), { passive: true });

  /* ==========================================================
     6. SCROLL REVEAL ANIMATIONS
     ========================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => {
            entry.target.classList.add('active');
          }, delay);
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback: show all
    revealElements.forEach(el => el.classList.add('active'));
  }

  /* ==========================================================
     7. ANIMATED COUNTERS
     ========================================================== */
  const counters = document.querySelectorAll('.counter');
  const animatedCounters = new Set();

  const animateCounter = (el) => {
    if (animatedCounters.has(el)) return;
    animatedCounters.add(el);

    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    };

    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window && counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(el => counterObserver.observe(el));
  }

  /* ==========================================================
     8. MENU TABS
     ========================================================== */
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuGrids = document.querySelectorAll('.menu-grid');

  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.category;

      // Deactivate all tabs
      menuTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Hide all grids, show target
      menuGrids.forEach(grid => {
        grid.classList.remove('active');
        if (grid.dataset.category === target) {
          // Small delay for transition
          setTimeout(() => grid.classList.add('active'), 50);
        }
      });
    });
  });

  // Activate first tab
  if (menuTabs.length > 0) {
    menuTabs[0].classList.add('active');
  }
  if (menuGrids.length > 0) {
    menuGrids[0].classList.add('active');
  }

  /* ==========================================================
     9. TESTIMONIAL CAROUSEL
     ========================================================== */
  const carousel = document.querySelector('.reviews-track');
  const reviewCards = document.querySelectorAll('.review-card');
  const dots = document.querySelectorAll('.reviews-dot');
  let currentReview = 0;
  let carouselInterval;

  const goToReview = (index) => {
    if (!carousel || reviewCards.length === 0) return;
    currentReview = index;

    carousel.style.transform = `translateX(-${currentReview * 100}%)`;

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentReview);
    });
  };

  const nextReview = () => {
    goToReview((currentReview + 1) % reviewCards.length);
  };

  const startCarousel = () => {
    carouselInterval = setInterval(nextReview, 5000);
  };

  const stopCarousel = () => {
    clearInterval(carouselInterval);
  };

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      goToReview(index);
      stopCarousel();
      startCarousel();
    });
  });

  if (carousel) {
    carousel.addEventListener('mouseenter', stopCarousel);
    carousel.addEventListener('mouseleave', startCarousel);
    startCarousel();
  }

  /* ==========================================================
     10. GALLERY LIGHTBOX
     ========================================================== */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = document.querySelector('.lightbox-img');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxPrev = document.querySelector('.lightbox-prev');
  const lightboxNext = document.querySelector('.lightbox-next');
  let currentGallery = 0;
  const galleryImages = [];

  galleryItems.forEach((item, index) => {
    const img = item.querySelector('img');
    if (img) {
      galleryImages.push(img.src);
    }

    item.addEventListener('click', () => {
      currentGallery = index;
      openLightbox(index);
    });
  });

  const openLightbox = (index) => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = galleryImages[index];
    lightbox.classList.add('active');
    document.body.classList.add('no-scroll');
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    document.body.classList.remove('no-scroll');
  };

  const prevImage = () => {
    currentGallery = (currentGallery - 1 + galleryImages.length) % galleryImages.length;
    if (lightboxImg) lightboxImg.src = galleryImages[currentGallery];
  };

  const nextImage = () => {
    currentGallery = (currentGallery + 1) % galleryImages.length;
    if (lightboxImg) lightboxImg.src = galleryImages[currentGallery];
  };

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', prevImage);
  if (lightboxNext) lightboxNext.addEventListener('click', nextImage);

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  });

  /* ==========================================================
     11. SCROLL TO TOP
     ========================================================== */
  const scrollTopBtn = document.querySelector('.scroll-top');

  const toggleScrollTop = () => {
    if (!scrollTopBtn) return;
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', debounce(toggleScrollTop, 50), { passive: true });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================================
     12. LAZY LOADING IMAGES
     ========================================================== */
  const lazyImages = document.querySelectorAll('img.lazy');

  if ('IntersectionObserver' in window && lazyImages.length > 0) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          img.addEventListener('load', () => {
            img.classList.add('loaded');
          });
          img.classList.remove('lazy');
          imageObserver.unobserve(img);
        }
      });
    }, {
      rootMargin: '100px 0px'
    });

    lazyImages.forEach(img => imageObserver.observe(img));
  } else {
    // Fallback
    lazyImages.forEach(img => {
      if (img.dataset.src) {
        img.src = img.dataset.src;
      }
    });
  }

  /* ==========================================================
     13. TYPED TEXT EFFECT
     ========================================================== */
  const typedElement = document.querySelector('.typed-text');
  const cursorElement = document.querySelector('.cursor');

  if (typedElement) {
    const words = ['Every Celebration', 'Family Dinners', 'Special Moments', 'Weekend Feasts', 'Joyful Gatherings'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const typeEffect = () => {
      const currentWord = words[wordIndex];

      if (isDeleting) {
        typedElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
      } else {
        typedElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
      }

      if (!isDeleting && charIndex === currentWord.length) {
        typingSpeed = 2000; // Pause at end
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typingSpeed = 400; // Pause before next word
      }

      setTimeout(typeEffect, typingSpeed);
    };

    // Start after hero animation
    setTimeout(typeEffect, 1500);
  }

  /* ==========================================================
     14. FORM HANDLING
     ========================================================== */
  const contactForm = document.querySelector('#contactForm');
  const reservationForm = document.querySelector('#reservationForm');

  const validateField = (input) => {
    const value = input.value.trim();
    let isValid = true;

    if (input.required && !value) {
      isValid = false;
    }

    if (input.type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      isValid = emailRegex.test(value);
    }

    if (input.type === 'tel' && value) {
      const phoneRegex = /^[\+]?[\d\s\-()]{8,}$/;
      isValid = phoneRegex.test(value);
    }

    if (isValid) {
      input.classList.remove('error');
    } else {
      input.classList.add('error');
    }

    return isValid;
  };

  const handleFormSubmit = (form) => {
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const inputs = form.querySelectorAll('.form-input[required]');
      let allValid = true;

      inputs.forEach(input => {
        if (!validateField(input)) {
          allValid = false;
        }
      });

      if (allValid) {
        // Show success message
        const formFields = form.querySelector('.form-fields');
        const formSuccess = form.querySelector('.form-success');

        if (formFields && formSuccess) {
          formFields.style.display = 'none';
          formSuccess.classList.add('show');
        }

        // Reset after 4 seconds
        setTimeout(() => {
          form.reset();
          if (formFields && formSuccess) {
            formFields.style.display = '';
            formSuccess.classList.remove('show');
          }
        }, 4000);
      }
    });

    // Real-time validation
    form.querySelectorAll('.form-input').forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('error')) {
          validateField(input);
        }
      });
    });
  };

  handleFormSubmit(contactForm);
  handleFormSubmit(reservationForm);

  /* ==========================================================
     15. CURRENT YEAR IN FOOTER
     ========================================================== */
  const yearEl = document.querySelector('#currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ==========================================================
     16. PARALLAX EFFECT (Subtle)
     ========================================================== */
  const parallaxSections = document.querySelectorAll('.parallax-bg');

  const handleParallax = () => {
    parallaxSections.forEach(section => {
      const rect = section.getBoundingClientRect();
      const scrolled = rect.top;
      const rate = 0.3;
      section.style.backgroundPositionY = `${scrolled * rate}px`;
    });
  };

  if (parallaxSections.length > 0) {
    window.addEventListener('scroll', debounce(handleParallax, 5), { passive: true });
  }

  /* ==========================================================
     17. PHONE LINK (CTA)
     ========================================================== */
  document.querySelectorAll('[data-action="call"]').forEach(btn => {
    btn.addEventListener('click', () => {
      window.location.href = 'tel:+917997995454';
    });
  });

  document.querySelectorAll('[data-action="whatsapp"]').forEach(btn => {
    btn.addEventListener('click', () => {
      window.open('https://wa.me/917997995454', '_blank');
    });
  });

  /* ==========================================================
     INIT COMPLETE
     ========================================================== */
  console.log('✨ Deluxe Mahal website initialized');
});

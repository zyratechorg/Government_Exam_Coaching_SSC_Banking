/* ==========================================================================
   GOVERNMENT EXAM COACHING – SSC & BANKING
   Core Global Script: Theme, RTL, Navigation, Reveal & Modals (main.js)
   ========================================================================== */

(function () {
  'use strict';

  const THEME_KEY = 'govexam_theme';
  const DIR_KEY = 'govexam_dir';

  // 1. Initialize Theme & Direction Immediately
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      const label = btn.querySelector('.theme-label');
      const iconSpan = btn.querySelector('.theme-icon');
      if (label) {
        label.textContent = theme === 'dark' ? 'Light' : 'Dark';
      }
      if (iconSpan) {
        iconSpan.innerHTML =
          theme === 'dark'
            ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
            : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
      }
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
      btn.setAttribute('title', theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    });
  }

  function applyDirection(dir) {
    document.documentElement.dir = dir;
    document.documentElement.setAttribute('dir', dir);
    localStorage.setItem(DIR_KEY, dir);
    document.querySelectorAll('[data-rtl-toggle]').forEach((btn) => {
      let iconSpan = btn.querySelector('.rtl-icon');
      const label = btn.querySelector('.rtl-label');
      if (!iconSpan) {
        iconSpan = document.createElement('span');
        iconSpan.className = 'rtl-icon';
        btn.insertBefore(iconSpan, btn.firstChild);
      }
      iconSpan.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7H4m0 0l4-4M4 7l4 4"/><path d="M4 17h16m0 0l-4-4m4 4l-4 4"/></svg>';
      if (label) {
        label.textContent = dir === 'rtl' ? 'LTR' : 'RTL';
      }
      btn.setAttribute('aria-label', dir === 'rtl' ? 'Switch to Left-to-Right (LTR)' : 'Switch to Right-to-Left (RTL)');
      btn.setAttribute('title', dir === 'rtl' ? 'Switch to Left-to-Right (LTR)' : 'Switch to Right-to-Left (RTL)');
    });
  }

  const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
  const savedDir = localStorage.getItem(DIR_KEY) || 'ltr';
  applyTheme(savedTheme);
  applyDirection(savedDir);

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(localStorage.getItem(THEME_KEY) || 'light');
    applyDirection(localStorage.getItem(DIR_KEY) || 'ltr');

    // Bind Theme Toggles
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    });

    // Bind RTL Toggles
    document.querySelectorAll('[data-rtl-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = document.documentElement.dir || 'ltr';
        applyDirection(current === 'rtl' ? 'ltr' : 'rtl');
      });
    });

    // 2. Sticky Header Scroll Effect
    const header = document.querySelector('.site-header');
    if (header) {
      const onScroll = () => {
        if (window.scrollY > 16) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    // 3. Mobile Drawer Navigation
    const mobileToggle = document.querySelector('[data-mobile-open]');
    const mobileClose = document.querySelector('[data-mobile-close]');
    const mobileDrawer = document.querySelector('.mobile-drawer');
    const mobileBackdrop = document.querySelector('.mobile-drawer-backdrop');

    function closeMobileMenu() {
      if (mobileDrawer) mobileDrawer.classList.remove('open');
      if (mobileBackdrop) mobileBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    }

    function openMobileMenu() {
      if (mobileDrawer) mobileDrawer.classList.add('open');
      if (mobileBackdrop) mobileBackdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    if (mobileToggle) mobileToggle.addEventListener('click', openMobileMenu);
    if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);
    if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeMobileMenu);

    // 4. Scroll Reveal Observer
    const revealItems = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealItems.length > 0) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      revealItems.forEach((el) => revealObserver.observe(el));
    } else {
      revealItems.forEach((el) => el.classList.add('visible'));
    }

    // 5. Animated Counters
    const counters = document.querySelectorAll('[data-count]');
    if ('IntersectionObserver' in window && counters.length > 0) {
      const counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target;
              const target = parseInt(el.getAttribute('data-count'), 10);
              const suffix = el.getAttribute('data-suffix') || '';
              if (!isNaN(target)) {
                let start = 0;
                const duration = 1400;
                const startTime = performance.now();
                const step = (now) => {
                  const progress = Math.min((now - startTime) / duration, 1);
                  const eased = 1 - Math.pow(1 - progress, 3);
                  el.textContent = Math.floor(eased * target).toLocaleString() + suffix;
                  if (progress < 1) {
                    requestAnimationFrame(step);
                  } else {
                    el.textContent = target.toLocaleString() + suffix;
                  }
                };
                requestAnimationFrame(step);
              }
              counterObserver.unobserve(el);
            }
          });
        },
        { threshold: 0.25 }
      );
      counters.forEach((c) => counterObserver.observe(c));
    }

    // 6. Subtle 3D Card Tilt Effect (Respecting prefers-reduced-motion)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && window.innerWidth > 1024) {
      document.querySelectorAll('.acad-card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateX = ((y - centerY) / centerY) * -2.5;
          const rotateY = ((x - centerX) / centerX) * 2.5;
          card.style.transform = `translateY(-6px) perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });
    }

    // 7. Universal Modal System
    window.GovModal = {
      open(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
          modal.classList.add('open');
          document.body.style.overflow = 'hidden';
        }
      },
      close(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
          modal.classList.remove('open');
          document.body.style.overflow = '';
        }
      },
      closeAll() {
        document.querySelectorAll('.modal-backdrop.open').forEach((m) => m.classList.remove('open'));
        document.body.style.overflow = '';
      }
    };

    document.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const modalId = btn.getAttribute('data-open-modal');
        const presetCourse = btn.getAttribute('data-course-name');
        const presetProduct = btn.getAttribute('data-product-name');
        if (presetCourse) {
          const courseInput = document.querySelector(`#${modalId} [name="selectedCourse"]`);
          if (courseInput) courseInput.value = presetCourse;
          const modalTitleSpan = document.querySelector(`#${modalId} [data-modal-course-title]`);
          if (modalTitleSpan) modalTitleSpan.textContent = presetCourse;
        }
        if (presetProduct) {
          const prodInput = document.querySelector(`#${modalId} [name="selectedProduct"]`);
          if (prodInput) prodInput.value = presetProduct;
        }
        window.GovModal.open(modalId);
      });
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.GovModal.closeAll();
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          window.GovModal.closeAll();
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        window.GovModal.closeAll();
        closeMobileMenu();
      }
    });

    // 7. Drop to Top (Back to Top) Functionality
    const dropToTopBtns = document.querySelectorAll('[data-back-to-top]');
    const floatingDropBtn = document.getElementById('dropToTopBtn');

    if (floatingDropBtn) {
      const handleScroll = () => {
        if (window.scrollY > 280) {
          floatingDropBtn.classList.add('is-visible');
        } else {
          floatingDropBtn.classList.remove('is-visible');
        }
      };
      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();
    }

    dropToTopBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    });
  });
})();

/* ==========================================================================
   GOVERNMENT EXAM COACHING – SSC & BANKING
   Student Dashboard Interactive Script (dashboard.js)
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const layout = document.querySelector('.dashboard-layout');
    const collapseBtn = document.querySelector('[data-dash-collapse]');
    const mobileOpenBtn = document.querySelector('[data-dash-mobile-open]');
    const backdrop = document.querySelector('.dash-sidebar-backdrop');
    const navBtns = document.querySelectorAll('[data-dash-nav]');

    // 1. Desktop / Tablet Collapsible Sidebar & Mobile Drawer
    if (collapseBtn && layout) {
      collapseBtn.addEventListener('click', () => {
        if (window.innerWidth <= 900) {
          layout.classList.toggle('mobile-sidebar-open');
        } else {
          layout.classList.toggle('sidebar-collapsed');
        }
      });
    }

    if (mobileOpenBtn && layout) {
      mobileOpenBtn.addEventListener('click', () => {
        layout.classList.add('mobile-sidebar-open');
      });
    }

    if (backdrop && layout) {
      backdrop.addEventListener('click', () => {
        layout.classList.remove('mobile-sidebar-open');
      });
    }

    // 2. Single-Section View Navigation & Active State
    const allSections = Array.from(document.querySelectorAll('.dash-section-block'));

    function showSection(targetId) {
      if (!targetId || targetId === 'logout') return;

      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      // Update nav buttons active state
      navBtns.forEach((b) => {
        const bTarget = b.getAttribute('data-dash-nav');
        if (bTarget === targetId) {
          b.classList.add('active');
          b.setAttribute('aria-selected', 'true');
        } else if (bTarget !== 'logout') {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        }
      });

      // Show ONLY the requested section alone, hide all other sections
      allSections.forEach((sec) => {
        if (sec.id === targetId) {
          sec.style.display = 'block';
          sec.classList.add('is-active');
        } else {
          sec.style.display = 'none';
          sec.classList.remove('is-active');
        }
      });

      // Close mobile drawer if open
      if (layout) layout.classList.remove('mobile-sidebar-open');

      // Scroll to top of content
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    navBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const targetId = btn.getAttribute('data-dash-nav');
        if (targetId === 'logout') {
          e.preventDefault();
          window.location.href = 'index.html';
          return;
        }
        e.preventDefault();
        showSection(targetId);
      });
    });

    // Initial load: check hash or default to 'dash-overview'
    const initialHash = window.location.hash ? window.location.hash.substring(1) : '';
    if (initialHash && document.getElementById(initialHash)) {
      showSection(initialHash);
    } else {
      showSection('dash-overview');
    }

    window.addEventListener('hashchange', () => {
      const hash = window.location.hash ? window.location.hash.substring(1) : '';
      if (hash && document.getElementById(hash)) {
        showSection(hash);
      }
    });

    // 3. Personalized Student Profile Load & Save
    const savedName = localStorage.getItem('govexam_student_name');
    if (savedName) {
      document.querySelectorAll('[data-student-name]').forEach((el) => {
        el.textContent = savedName;
      });
      const profNameInput = document.getElementById('profFullName');
      if (profNameInput) profNameInput.value = savedName;
    }

    const profileForm = document.getElementById('dashProfileForm');
    if (profileForm) {
      profileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('profFullName');
        if (nameInput && nameInput.value.trim()) {
          localStorage.setItem('govexam_student_name', nameInput.value.trim());
          document.querySelectorAll('[data-student-name]').forEach((el) => {
            el.textContent = nameInput.value.trim();
          });
        }
        const msg = document.getElementById('profSaveNotice');
        if (msg) {
          msg.style.display = 'block';
          setTimeout(() => {
            msg.style.display = 'none';
          }, 3000);
        }
      });
    }

    // 4. Interactive Action Feedback (Join Class / Continue Lesson / Attempt Test)
    const toastBox = document.getElementById('dashActionToast');
    function showDashToast(text) {
      if (!toastBox) return;
      toastBox.textContent = text;
      toastBox.style.display = 'block';
      clearTimeout(toastBox._timer);
      toastBox._timer = setTimeout(() => {
        toastBox.style.display = 'none';
      }, 3500);
    }

    document.querySelectorAll('[data-dash-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const msg = btn.getAttribute('data-dash-action');
        showDashToast(msg);
      });
    });
  });
})();

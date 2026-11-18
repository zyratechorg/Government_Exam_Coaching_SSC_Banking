/* ==========================================================================
   GOVERNMENT EXAM COACHING – SSC & BANKING
   Standalone Authentication Logic: Login & Register (auth.js)
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Show / Hide Password Toggle
    document.querySelectorAll('[data-toggle-password]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-toggle-password');
        const input = document.getElementById(targetId);
        if (!input) return;
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        btn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
        btn.setAttribute('title', isPassword ? 'Hide password' : 'Show password');
        const eyeShow = btn.querySelector('.eye-show');
        const eyeHide = btn.querySelector('.eye-hide');
        if (eyeShow && eyeHide) {
          eyeShow.style.display = isPassword ? 'none' : 'block';
          eyeHide.style.display = isPassword ? 'block' : 'none';
        }
      });
    });

    // 2. Forgot Password Demo Trigger
    const forgotBtn = document.getElementById('forgotPasswordTrigger');
    const forgotNotice = document.getElementById('forgotPasswordNotice');
    if (forgotBtn && forgotNotice) {
      forgotBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const emailField = document.getElementById('loginEmail');
        const emailVal = emailField ? emailField.value.trim() : '';
        forgotNotice.style.display = 'block';
        forgotNotice.innerHTML = emailVal
          ? `A password reset verification link has been sent to <strong>${emailVal}</strong> (Demo Preview).`
          : `Enter your registered email address above and click Forgot Password to receive a reset link (Demo Preview).`;
      });
    }

    // 3. Login Form Validation & Submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        const emailInput = document.getElementById('loginEmail');
        const passInput = document.getElementById('loginPassword');

        const emailOk = emailInput && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
        const passOk = passInput && passInput.value.trim().length >= 6;

        if (!emailOk) {
          valid = false;
          emailInput.closest('.form-group').classList.add('invalid');
        } else {
          emailInput.closest('.form-group').classList.remove('invalid');
        }

        if (!passOk) {
          valid = false;
          passInput.closest('.form-group').classList.add('invalid');
        } else {
          passInput.closest('.form-group').classList.remove('invalid');
        }

        if (!valid) return;

        const successBox = document.getElementById('loginSuccessBox');
        if (successBox) {
          successBox.style.display = 'block';
          setTimeout(() => {
            window.location.href = 'dashboard.html';
          }, 1100);
        }
      });
    }

    // 4. Registration Form Validation & Submission
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
      registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        const nameInput = document.getElementById('regName');
        const emailInput = document.getElementById('regEmail');
        const mobileInput = document.getElementById('regMobile');
        const examSelect = document.getElementById('regExam');
        const courseSelect = document.getElementById('regCourse');
        const passInput = document.getElementById('regPassword');
        const confirmInput = document.getElementById('regConfirmPassword');
        const termsCheck = document.getElementById('regTerms');

        const checkField = (el, cond) => {
          if (!el) return;
          const group = el.closest('.form-group');
          if (!cond) {
            valid = false;
            if (group) group.classList.add('invalid');
          } else {
            if (group) group.classList.remove('invalid');
          }
        };

        checkField(nameInput, nameInput && nameInput.value.trim().length >= 3);
        checkField(emailInput, emailInput && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim()));
        checkField(mobileInput, mobileInput && /^[0-9+\-\s]{10,15}$/.test(mobileInput.value.trim()));
        checkField(examSelect, examSelect && examSelect.value !== '');
        checkField(courseSelect, courseSelect && courseSelect.value !== '');
        checkField(passInput, passInput && passInput.value.length >= 6);
        checkField(
          confirmInput,
          confirmInput && passInput && confirmInput.value.length >= 6 && confirmInput.value === passInput.value
        );
        checkField(termsCheck, termsCheck && termsCheck.checked);

        if (!valid) return;

        // Save student name for Dashboard greeting
        if (nameInput) {
          localStorage.setItem('govexam_student_name', nameInput.value.trim());
        }

        const successBox = document.getElementById('registerSuccessBox');
        if (successBox) {
          successBox.style.display = 'block';
          registerForm.reset();
          setTimeout(() => {
            window.location.href = 'dashboard.html';
          }, 1400);
        }
      });
    }
  });
})();

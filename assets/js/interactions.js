/* ==========================================================================
   GOVERNMENT EXAM COACHING – SSC & BANKING
   Page Interactions: Filters, Search, Modals, CBT Mock Test Engine (interactions.js)
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Universal Category Filter + Search System (Courses, Products, Faculty, Study Materials)
    document.querySelectorAll('[data-filter-Scope]').forEach((scopeEl) => {
      const scopeName = scopeEl.getAttribute('data-filter-Scope');
      const filterBtns = scopeEl.querySelectorAll('[data-filter-val]');
      const searchInput = scopeEl.querySelector('[data-search-input]');
      const targetCards = document.querySelectorAll(`[data-filter-item="${scopeName}"]`);
      const emptyNotice = document.querySelector(`[data-filter-empty="${scopeName}"]`);

      let activeCategory = 'all';
      let searchQuery = '';

      function updateFilterView() {
        let visibleCount = 0;
        targetCards.forEach((card) => {
          const cats = (card.getAttribute('data-category') || '').toLowerCase().split(/\s+/);
          const text = card.textContent.toLowerCase();
          const matchCat = activeCategory === 'all' || cats.includes(activeCategory);
          const matchSearch = !searchQuery || text.includes(searchQuery);

          if (matchCat && matchSearch) {
            card.style.display = '';
            visibleCount++;
          } else {
            card.style.display = 'none';
          }
        });

        if (emptyNotice) {
          emptyNotice.style.display = visibleCount === 0 ? 'block' : 'none';
        }

        if (scopeName === 'courses') {
          const grid = document.getElementById('coursesGrid');
          const countBadge = document.getElementById('courseCountBadge');
          const titleEl = document.getElementById('courseSectionTitle');
          const eyebrowEl = document.getElementById('courseEyebrow');
          const descEl = document.getElementById('courseSectionDesc');

          if (grid) {
            if (visibleCount === 2) {
              grid.classList.add('view-dual');
            } else {
              grid.classList.remove('view-dual');
            }
          }

          if (countBadge) {
            // The badge is now a chip with a nested <span> for text
            const chipSpan = countBadge.querySelector('span');
            const label = `Showing ${visibleCount} Program${visibleCount === 1 ? '' : 's'}`;
            if (chipSpan) {
              chipSpan.textContent = label;
            } else {
              countBadge.textContent = label;
            }
          }

          if (titleEl && eyebrowEl && descEl) {
            if (activeCategory === 'foundation') {
              eyebrowEl.innerHTML = '<span class="eyebrow-dot"></span>ZERO-TO-OFFICER TRACKS';
              titleEl.textContent = 'Foundation Preparation Programs';
              descEl.textContent = 'Comprehensive foundation courses designed for beginners, college freshers, and first-time aspirants establishing strong conceptual roots.';
            } else if (activeCategory === 'advanced') {
              eyebrowEl.innerHTML = '<span class="eyebrow-dot"></span>OFFICER &amp; GRADUATE CADRE MASTERY';
              titleEl.textContent = 'Advanced Preparation Masterclasses';
              descEl.textContent = 'High-intensity Tier-II & Mains programs focused on advanced mathematical concepts, multi-layer logical puzzles, and descriptive writing.';
            } else if (activeCategory === 'ssc') {
              eyebrowEl.innerHTML = '<span class="eyebrow-dot"></span>STAFF SELECTION COMMISSION';
              titleEl.textContent = 'Staff Selection Commission (SSC) Programs';
              descEl.textContent = 'Targeted Tier-I and Tier-II programs covering Arithmetic, Advance Mathematics, English Comprehension, and General Studies.';
            } else if (activeCategory === 'banking') {
              eyebrowEl.innerHTML = '<span class="eyebrow-dot"></span>PUBLIC SECTOR &amp; CENTRAL BANKING';
              titleEl.textContent = 'Banking &amp; Insurance Preparation Programs';
              descEl.textContent = 'Master sectional time limits, high-level Data Interpretation, logical puzzles, and financial awareness for Officer and Clerical cadres.';
            } else {
              eyebrowEl.innerHTML = '<span class="eyebrow-dot"></span>CURATED EXAM TRACKS';
              titleEl.textContent = 'Comprehensive SSC &amp; Banking Programs';
              descEl.textContent = 'Explore structured Tier-I, Tier-II, Prelims, and Mains courses designed for high speed, conceptual depth, and first-attempt success.';
            }
          }
        }
      }

      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          filterBtns.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          activeCategory = (btn.getAttribute('data-filter-val') || 'all').toLowerCase();
          updateFilterView();
        });
      });

      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          searchQuery = e.target.value.trim().toLowerCase();
          updateFilterView();
        });
      }

      // Initialize filter view state on load
      updateFilterView();
    });

    // 2. Dynamic Course Details Modal Population
    document.querySelectorAll('[data-view-course]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const title = btn.getAttribute('data-course-title') || 'Competitive Exam Preparation Program';
        const exam = btn.getAttribute('data-course-exam') || 'SSC & Banking Examinations';
        const duration = btn.getAttribute('data-course-duration') || '6 Months Comprehensive Batch';
        const schedule = btn.getAttribute('data-course-schedule') || 'Mon–Sat | Morning & Evening Live Batches';
        const subjects = btn.getAttribute('data-course-subjects') || 'Quantitative Aptitude, Reasoning, English Language, General & Banking Awareness';
        const syllabus = btn.getAttribute('data-course-syllabus') || 'Tier-I & Tier-II / Prelims & Mains Complete Concept Modules + 45 Full-Length CBT Mock Tests + Printed & PDF Notes';

        const detailModal = document.getElementById('courseDetailModal');
        if (detailModal) {
          const setEl = (sel, val) => {
            const el = detailModal.querySelector(sel);
            if (el) el.textContent = val;
          };
          setEl('[data-cd-title]', title);
          setEl('[data-cd-exam]', exam);
          setEl('[data-cd-duration]', duration);
          setEl('[data-cd-schedule]', schedule);
          setEl('[data-cd-subjects]', subjects);
          setEl('[data-cd-syllabus]', syllabus);

          const enrolTrigger = detailModal.querySelector('[data-cd-enrol-btn]');
          if (enrolTrigger) {
            enrolTrigger.onclick = () => {
              window.GovModal.close('courseDetailModal');
              const enrolInput = document.querySelector('#enrolModal [name="selectedCourse"]');
              if (enrolInput) enrolInput.value = title;
              window.GovModal.open('enrolModal');
            };
          }
          window.GovModal.open('courseDetailModal');
        }
      });
    });

    // 3. Dynamic Product Details Modal Population
    document.querySelectorAll('[data-view-product]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const title = btn.getAttribute('data-prod-title') || 'Exam Preparation Resource Pack';
        const category = btn.getAttribute('data-prod-cat') || 'SSC & Banking Resource';
        const contents = btn.getAttribute('data-prod-contents') || 'Topic-wise solved examples, OMR/CBT practice sets, and revision summaries.';
        const format = btn.getAttribute('data-prod-format') || 'Printed Hardcopy + Instant Digital Portal Access';
        const count = btn.getAttribute('data-prod-count') || '2,500+ Practice Questions & 30 Mock Papers';

        const prodModal = document.getElementById('productDetailModal');
        if (prodModal) {
          const setEl = (sel, val) => {
            const el = prodModal.querySelector(sel);
            if (el) el.textContent = val;
          };
          setEl('[data-pd-title]', title);
          setEl('[data-pd-cat]', category);
          setEl('[data-pd-contents]', contents);
          setEl('[data-pd-format]', format);
          setEl('[data-pd-count]', count);

          const enquireTrigger = prodModal.querySelector('[data-pd-enquire-btn]');
          if (enquireTrigger) {
            enquireTrigger.onclick = () => {
              window.GovModal.close('productDetailModal');
              const prodInput = document.querySelector('#productEnquiryModal [name="selectedProduct"]');
              if (prodInput) prodInput.value = title;
              window.GovModal.open('productEnquiryModal');
            };
          }
          window.GovModal.open('productDetailModal');
        }
      });
    });

    // 4.Validated Demo Form Handler (Enrolment, Product Enquiry, Contact Form)
    document.querySelectorAll('[data-validated-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        form.querySelectorAll('[required]').forEach((input) => {
          const group = input.closest('.form-group');
          const val = input.value.trim();
          let fieldValid = val.length > 0;

          if (input.type === 'email') {
            fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
          } else if (input.name === 'mobile' || input.type === 'tel') {
            fieldValid = /^[0-9+\-\s]{10,15}$/.test(val);
          }

          if (!fieldValid) {
            valid = false;
            if (group) group.classList.add('invalid');
          } else {
            if (group) group.classList.remove('invalid');
          }
        });

        if (!valid) return;

        const feedbackEl = form.querySelector('.form-success-banner');
        if (feedbackEl) {
          feedbackEl.style.display = 'block';
          form.reset();
          setTimeout(() => {
            feedbackEl.style.display = 'none';
            if (form.closest('.modal-backdrop')) {
              window.GovModal.closeAll();
            }
          }, 3200);
        }
      });
    });

    // 5. Interactive CBT Mock Test Engine (Mock Tests Page & Home 2 Preview)
    const examEngine = document.getElementById('cbtExamEngine');
    if (examEngine) {
      const questions = [
        {
          id: 1,
          subject: 'Quantitative Aptitude',
          question: 'A sum of money at compound interest amounts to ₹12,100 in 2 years and ₹13,310 in 3 years (compounded annually). What is the annual rate of interest and the principal amount?',
          options: [
            '10% per annum; Principal = ₹10,000',
            '12% per annum; Principal = ₹9,500',
            '8% per annum; Principal = ₹10,500',
            '10% per annum; Principal = ₹11,000'
          ],
          correct: 0
        },
        {
          id: 2,
          subject: 'Reasoning Ability',
          question: 'In a certain code language, if "BANKING" is coded as "CBOLJOH", and "OFFICER" is coded as "PGGJDFS", how will "RESERVE" be written in that code?',
          options: [
            'SFTFSWF',
            'SFTFSWE',
            'QDRDQUD',
            'SFUFSWF'
          ],
          correct: 0
        },
        {
          id: 3,
          subject: 'English Language',
          question: 'Select the most appropriate option to substitute the underlined segment: "Neither the branch manager nor the probationary officers was present during the audit inspection."',
          options: [
            'were present during',
            'has been present during',
            'is present at',
            'No substitution required'
          ],
          correct: 0
        },
        {
          id: 4,
          subject: 'General Awareness (Polity)',
          question: 'Under which Article of the Constitution of India is the Finance Commission constituted by the President every fifth year?',
          options: [
            'Article 280',
            'Article 315',
            'Article 112',
            'Article 324'
          ],
          correct: 0
        },
        {
          id: 5,
          subject: 'Banking & Financial Awareness',
          question: 'Which monetary policy instrument represents the interest rate at which the Reserve Bank of India (RBI) lends short-term funds to scheduled commercial banks against approved government securities?',
          options: [
            'Repo Rate (Repurchase Rate)',
            'Reverse Repo Rate',
            'Statutory Liquidity Ratio (SLR)',
            'Cash Reserve Ratio (CRR)'
          ],
          correct: 0
        }
      ];

      let currentIndex = 0;
      const userAnswers = Array(questions.length).fill(null);
      const reviewFlags = Array(questions.length).fill(false);
      let timeRemaining = 15 * 60; // 15 minutes demo timer

      const qNumEl = examEngine.querySelector('[data-cbt-qnum]');
      const qSubjEl = examEngine.querySelector('[data-cbt-subj]');
      const qTextEl = examEngine.querySelector('[data-cbt-qtext]');
      const optionsContainer = examEngine.querySelector('[data-cbt-options]');
      const paletteBtns = examEngine.querySelectorAll('[data-cbt-palette]');
      const timerEl = examEngine.querySelector('[data-cbt-timer]');
      const prevBtn = examEngine.querySelector('[data-cbt-prev]');
      const nextBtn = examEngine.querySelector('[data-cbt-next]');
      const reviewBtn = examEngine.querySelector('[data-cbt-review]');
      const clearBtn = examEngine.querySelector('[data-cbt-clear]');
      const submitBtn = examEngine.querySelector('[data-cbt-submit]');
      const resultBanner = document.getElementById('cbtResultFeedback');

      function renderQuestion() {
        const q = questions[currentIndex];
        if (qNumEl) qNumEl.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
        if (qSubjEl) qSubjEl.textContent = q.subject;
        if (qTextEl) qTextEl.textContent = q.question;

        if (optionsContainer) {
          optionsContainer.innerHTML = '';
          const letters = ['A', 'B', 'C', 'D'];
          q.options.forEach((optText, optIdx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'exam-option-btn' + (userAnswers[currentIndex] === optIdx ? ' selected' : '');
            btn.innerHTML = `<span class="exam-option-letter">${letters[optIdx]}</span><span>${optText}</span>`;
            btn.addEventListener('click', () => {
              userAnswers[currentIndex] = optIdx;
              renderQuestion();
            });
            optionsContainer.appendChild(btn);
          });
        }

        paletteBtns.forEach((pBtn, idx) => {
          pBtn.classList.remove('current', 'answered', 'review');
          if (idx === currentIndex) pBtn.classList.add('current');
          if (reviewFlags[idx]) {
            pBtn.classList.add('review');
          } else if (userAnswers[idx] !== null) {
            pBtn.classList.add('answered');
          }
        });
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          if (currentIndex > 0) {
            currentIndex--;
            renderQuestion();
          }
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          if (currentIndex < questions.length - 1) {
            currentIndex++;
          } else {
            currentIndex = 0;
          }
          renderQuestion();
        });
      }

      if (reviewBtn) {
        reviewBtn.addEventListener('click', () => {
          reviewFlags[currentIndex] = !reviewFlags[currentIndex];
          renderQuestion();
        });
      }

      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          userAnswers[currentIndex] = null;
          reviewFlags[currentIndex] = false;
          renderQuestion();
        });
      }

      paletteBtns.forEach((pBtn, idx) => {
        pBtn.addEventListener('click', () => {
          currentIndex = idx;
          renderQuestion();
        });
      });

      if (submitBtn) {
        submitBtn.addEventListener('click', () => {
          let correctCount = 0;
          let attemptedCount = 0;
          userAnswers.forEach((ans, idx) => {
            if (ans !== null) {
              attemptedCount++;
              if (ans === questions[idx].correct) correctCount++;
            }
          });
          const incorrectCount = attemptedCount - correctCount;
          const score = (correctCount * 2 - incorrectCount * 0.5).toFixed(1);
          const accuracy = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

          const scoreEl = document.querySelector('[data-perf-score]');
          const accEl = document.querySelector('[data-perf-accuracy]');
          const corrEl = document.querySelector('[data-perf-correct]');
          const incEl = document.querySelector('[data-perf-incorrect]');

          if (scoreEl) scoreEl.textContent = `${score} / 10.0`;
          if (accEl) accEl.textContent = `${accuracy}%`;
          if (corrEl) corrEl.textContent = `${correctCount} Correct`;
          if (incEl) incEl.textContent = `${incorrectCount} Incorrect`;

          if (resultBanner) {
            resultBanner.style.display = 'block';
            resultBanner.innerHTML = `<strong>Mock Test Submitted!</strong> Attempted: ${attemptedCount}/${questions.length} | Correct: ${correctCount} | Incorrect: ${incorrectCount} | Net Score: <strong>${score} / 10.0</strong> (${accuracy}% Accuracy). Scroll down to review your updated Performance Analytics.`;
            resultBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        });
      }

      // Live Countdown Timer
      if (timerEl) {
        setInterval(() => {
          if (timeRemaining > 0) {
            timeRemaining--;
            const mins = String(Math.floor(timeRemaining / 60)).padStart(2, '0');
            const secs = String(timeRemaining % 60).padStart(2, '0');
            timerEl.textContent = `00:${mins}:${secs}`;
          }
        }, 1000);
      }

      renderQuestion();
    }

    // 6. 360° Academic Support Horizontal Split-Card Carousel (Home 1 Section 3)
    const supportCarousel = document.getElementById('supportSplitCarousel');
    if (supportCarousel) {
      const track = supportCarousel.querySelector('[data-support-track]');
      const cards = track ? track.querySelectorAll('.support-split-card') : [];
      const prevBtn = supportCarousel.querySelector('[data-support-prev]');
      const nextBtn = supportCarousel.querySelector('[data-support-next]');
      const dotsContainer = supportCarousel.querySelector('[data-support-dots]');
      let currentSlide = 0;

      function getMaxSlide() {
        const perView = window.innerWidth <= 1080 ? 1 : 2;
        return Math.max(0, cards.length - perView);
      }

      function renderDots() {
        if (!dotsContainer) return;
        const maxSlide = getMaxSlide();
        dotsContainer.innerHTML = '';
        for (let i = 0; i <= maxSlide; i++) {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'support-dot-btn' + (i === currentSlide ? ' active' : '');
          dot.setAttribute('aria-label', `Slide ${i + 1}`);
          dot.addEventListener('click', () => {
            currentSlide = i;
            updateCarousel();
          });
          dotsContainer.appendChild(dot);
        }
      }

      function updateCarousel() {
        if (!track || cards.length === 0) return;
        const maxSlide = getMaxSlide();
        if (currentSlide > maxSlide) currentSlide = maxSlide;
        if (currentSlide < 0) currentSlide = 0;

        const firstCard = cards[0];
        const style = window.getComputedStyle(track);
        const gap = parseFloat(style.columnGap || style.gap || '28') || 28;
        const stepWidth = firstCard.getBoundingClientRect().width + gap;
        const isRtl = document.documentElement.dir === 'rtl';
        const offset = currentSlide * stepWidth * (isRtl ? 1 : -1);

        track.style.transform = `translate3d(${offset}px, 0, 0)`;
        renderDots();
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          const maxSlide = getMaxSlide();
          currentSlide = currentSlide > 0 ? currentSlide - 1 : maxSlide;
          updateCarousel();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          const maxSlide = getMaxSlide();
          currentSlide = currentSlide < maxSlide ? currentSlide + 1 : 0;
          updateCarousel();
        });
      }

      window.addEventListener('resize', updateCarousel);
      document.querySelectorAll('[data-rtl-toggle]').forEach((btn) => {
        btn.addEventListener('click', () => setTimeout(updateCarousel, 50));
      });

      updateCarousel();
    }

    // 7. 3D Center-Spotlight Subject Coverflow Carousel (Home 2 Section 3)
    const coverflowStage = document.getElementById('subjectCoverflowCarousel');
    if (coverflowStage) {
      const cards = Array.from(coverflowStage.querySelectorAll('[data-coverflow-card]'));
      const prevBtn = coverflowStage.querySelector('[data-coverflow-prev]');
      const nextBtn = coverflowStage.querySelector('[data-coverflow-next]');
      const tabs = Array.from(document.querySelectorAll('[data-coverflow-tab]'));
      let activeIdx = 0;

      function updateCoverflow() {
        const total = cards.length;
        if (total === 0) return;
        const prevIdx = (activeIdx - 1 + total) % total;
        const nextIdx = (activeIdx + 1) % total;

        cards.forEach((card, idx) => {
          card.classList.remove('is-active', 'is-prev', 'is-next');
          if (idx === activeIdx) {
            card.classList.add('is-active');
          } else if (idx === prevIdx) {
            card.classList.add('is-prev');
          } else if (idx === nextIdx) {
            card.classList.add('is-next');
          }
        });

        tabs.forEach((tab, idx) => {
          tab.classList.toggle('active', idx === activeIdx);
        });
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          activeIdx = (activeIdx - 1 + cards.length) % cards.length;
          updateCoverflow();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          activeIdx = (activeIdx + 1) % cards.length;
          updateCoverflow();
        });
      }

      cards.forEach((card, idx) => {
        card.addEventListener('click', (e) => {
          if (idx !== activeIdx) {
            e.preventDefault();
            activeIdx = idx;
            updateCoverflow();
          }
        });
      });

      tabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => {
          activeIdx = idx;
          updateCoverflow();
        });
      });

      updateCoverflow();
    }

    // 8. 3D Coverflow Carousel for Study Material Packages (products.html Section 02)
    const kitsStage = document.getElementById('kitsCoverflowCarousel');
    if (kitsStage) {
      const cards = Array.from(kitsStage.querySelectorAll('[data-kits-card]'));
      const prevBtn = kitsStage.querySelector('[data-kits-prev]');
      const nextBtn = kitsStage.querySelector('[data-kits-next]');
      const tabs = Array.from(document.querySelectorAll('[data-kits-tab]'));
      let activeIdx = 0;

      function updateKitsCoverflow() {
        const total = cards.length;
        if (total === 0) return;
        const prevIdx = (activeIdx - 1 + total) % total;
        const nextIdx = (activeIdx + 1) % total;

        cards.forEach((card, idx) => {
          card.classList.remove('is-active', 'is-prev', 'is-next');
          if (idx === activeIdx) {
            card.classList.add('is-active');
          } else if (idx === prevIdx) {
            card.classList.add('is-prev');
          } else if (idx === nextIdx) {
            card.classList.add('is-next');
          }
        });

        tabs.forEach((tab, idx) => {
          const isActive = idx === activeIdx;
          tab.classList.toggle('active', isActive);
          tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
          e.preventDefault();
          activeIdx = (activeIdx - 1 + cards.length) % cards.length;
          updateKitsCoverflow();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
          e.preventDefault();
          activeIdx = (activeIdx + 1) % cards.length;
          updateKitsCoverflow();
        });
      }

      cards.forEach((card, idx) => {
        card.addEventListener('click', (e) => {
          if (idx !== activeIdx && !e.target.closest('button')) {
            e.preventDefault();
            activeIdx = idx;
            updateKitsCoverflow();
          }
        });
      });

      tabs.forEach((tab, idx) => {
        tab.addEventListener('click', (e) => {
          e.preventDefault();
          activeIdx = idx;
          updateKitsCoverflow();
        });
      });

      updateKitsCoverflow();
    }

    // 9. Slider Showcase for Student Voices Testimonials (results.html Section 04)
    const voicesSlider = document.getElementById('voicesSliderShowcase') || document.getElementById('voicesCoverflowCarousel');
    if (voicesSlider) {
      const track = voicesSlider.querySelector('[data-voices-track]');
      const slides = Array.from(voicesSlider.querySelectorAll('[data-voices-card]'));
      const prevBtn = voicesSlider.querySelector('[data-voices-prev]');
      const nextBtn = voicesSlider.querySelector('[data-voices-next]');
      const dots = Array.from(voicesSlider.querySelectorAll('[data-voices-dot]'));
      let activeIdx = 0;

      function updateVoicesSlider() {
        const total = slides.length;
        if (total === 0) return;

        if (track) {
          track.style.transform = `translateX(-${activeIdx * 100}%)`;
        }

        slides.forEach((slide, idx) => {
          slide.classList.toggle('is-active', idx === activeIdx);
        });

        dots.forEach((dot, idx) => {
          const isActive = idx === activeIdx;
          dot.classList.toggle('active', isActive);
          dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
          e.preventDefault();
          activeIdx = (activeIdx - 1 + slides.length) % slides.length;
          updateVoicesSlider();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
          e.preventDefault();
          activeIdx = (activeIdx + 1) % slides.length;
          updateVoicesSlider();
        });
      }

      dots.forEach((dot, idx) => {
        dot.addEventListener('click', (e) => {
          e.preventDefault();
          activeIdx = idx;
          updateVoicesSlider();
        });
      });

      // Touch / swipe support
      let touchStartX = 0;
      let touchEndX = 0;
      voicesSlider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      voicesSlider.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 45) {
          if (diff > 0) {
            activeIdx = (activeIdx + 1) % slides.length;
          } else {
            activeIdx = (activeIdx - 1 + slides.length) % slides.length;
          }
          updateVoicesSlider();
        }
      }, { passive: true });

      updateVoicesSlider();
    }

    // 9B. 3D Coverflow Testimonials (results.html Section 04 - #voicesCoverflowStage)
    const vcfStage = document.getElementById('voicesCoverflowStage') || document.querySelector('[data-vcf-stage]');
    if (vcfStage) {
      const vcfCards = Array.from(vcfStage.querySelectorAll('[data-vcf-card]'));
      const vcfPrev = vcfStage.querySelector('[data-vcf-prev]');
      const vcfNext = vcfStage.querySelector('[data-vcf-next]');
      const vcfDots = Array.from(vcfStage.querySelectorAll('[data-vcf-dot]'));
      let vcfActive = 0;

      function updateVcfCoverflow() {
        const total = vcfCards.length;
        if (total === 0) return;
        const prevIdx = (vcfActive - 1 + total) % total;
        const nextIdx = (vcfActive + 1) % total;

        vcfCards.forEach((card, idx) => {
          card.classList.remove('is-active', 'is-prev', 'is-next', 'is-far-prev', 'is-far-next');
          if (idx === vcfActive) {
            card.classList.add('is-active');
          } else if (idx === prevIdx) {
            card.classList.add('is-prev');
          } else if (idx === nextIdx) {
            card.classList.add('is-next');
          } else {
            card.classList.add('is-far-next');
          }
        });

        vcfDots.forEach((dot, idx) => {
          const isActive = idx === vcfActive;
          dot.classList.toggle('active', isActive);
          dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
      }

      if (vcfPrev) {
        vcfPrev.addEventListener('click', (e) => {
          e.preventDefault();
          vcfActive = (vcfActive - 1 + vcfCards.length) % vcfCards.length;
          updateVcfCoverflow();
        });
      }

      if (vcfNext) {
        vcfNext.addEventListener('click', (e) => {
          e.preventDefault();
          vcfActive = (vcfActive + 1) % vcfCards.length;
          updateVcfCoverflow();
        });
      }

      vcfCards.forEach((card, idx) => {
        card.addEventListener('click', () => {
          if (idx !== vcfActive) {
            vcfActive = idx;
            updateVcfCoverflow();
          }
        });
      });

      vcfDots.forEach((dot, idx) => {
        dot.addEventListener('click', (e) => {
          e.preventDefault();
          vcfActive = idx;
          updateVcfCoverflow();
        });
      });

      let vcfTouchX = 0;
      vcfStage.addEventListener('touchstart', (e) => {
        vcfTouchX = e.changedTouches[0].screenX;
      }, { passive: true });

      vcfStage.addEventListener('touchend', (e) => {
        const diff = vcfTouchX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 45) {
          vcfActive = diff > 0
            ? (vcfActive + 1) % vcfCards.length
            : (vcfActive - 1 + vcfCards.length) % vcfCards.length;
          updateVcfCoverflow();
        }
      }, { passive: true });

      updateVcfCoverflow();
    }

    // 10. FAQ Accordion (contact.html)
    const faqAccordion = document.getElementById('contactFaqAccordion');
    if (faqAccordion) {
      const faqItems = Array.from(faqAccordion.querySelectorAll('[data-faq-item]'));

      faqItems.forEach((item) => {
        const trigger = item.querySelector('[data-faq-trigger]');
        const panel = item.querySelector('[data-faq-panel]');
        if (!trigger || !panel) return;

        trigger.addEventListener('click', () => {
          const isOpen = item.classList.contains('is-open');

          // Close all others
          faqItems.forEach((other) => {
            if (other !== item) {
              other.classList.remove('is-open');
              const otherPanel = other.querySelector('[data-faq-panel]');
              const otherTrigger = other.querySelector('[data-faq-trigger]');
              if (otherPanel) otherPanel.classList.remove('is-open');
              if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
            }
          });

          // Toggle current
          item.classList.toggle('is-open', !isOpen);
          panel.classList.toggle('is-open', !isOpen);
          trigger.setAttribute('aria-expanded', (!isOpen).toString());
        });
      });
    }
  });
})();

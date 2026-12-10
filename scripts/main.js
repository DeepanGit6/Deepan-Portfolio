/**
 * Main Controller - Deepan A Portfolio
 * Orchestrates:
 * 1. Magnetic custom cursor & magnetic button physics
 * 2. Performance mode switcher (Cinematic 3D vs Eco Battery-Saver)
 * 3. Web Audio engine toggle & procedural telemetry sound effects
 * 4. Resume image viewer, print stylesheet & download
 * 5. Interactive Contact Form with validation, toast alerts & 1-click clipboard
 * 6. Dynamic frosted navigation bar on scroll & mobile drawer
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Magnetic Custom Cursor
  const cursorDot = document.getElementById('cursor-dot');
  const cursorFollower = document.getElementById('cursor-follower');

  let mouseX = -100, mouseY = -100;
  let followerX = -100, followerY = -100;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursorDot) {
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }
  });

  function updateCursor() {
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;
    if (cursorFollower) {
      cursorFollower.style.left = `${followerX}px`;
      cursorFollower.style.top = `${followerY}px`;
    }
    requestAnimationFrame(updateCursor);
  }
  updateCursor();

  // Attach hover styles & audio telemetry to interactive elements
  const interactiveElements = document.querySelectorAll('a, button, input, textarea, .glass-card-interactive, .project-card, .project-3d-card, canvas');
  interactiveElements.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-hover');
      if (window.soundEngine && el.tagName !== 'CANVAS') {
        window.soundEngine.playHover();
      }
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-hover');
    });
    el.addEventListener('click', () => {
      if (window.soundEngine) {
        window.soundEngine.playClick();
      }
    });
  });

  // 2. Magnetic Buttons Effect
  const magneticButtons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-magnetic');
  magneticButtons.forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      if (document.body.classList.contains('eco-mode')) return;
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
    });
  });

  // 3. Performance Mode Controller (Cinematic 3D vs Eco Battery Saver)
  const perfToggleBtn = document.getElementById('perf-toggle-btn');
  const perfIcon = document.getElementById('perf-icon');
  const perfText = document.getElementById('perf-text');

  function initPerformanceMode() {
    const savedMode = localStorage.getItem('deepan_perf_mode');
    const isEco = savedMode === 'eco';
    applyPerformanceMode(isEco);
  }

  function applyPerformanceMode(isEco) {
    if (isEco) {
      document.body.classList.add('eco-mode');
      if (perfIcon) perfIcon.textContent = '🍃';
      if (perfText) perfText.textContent = 'Eco Mode';
      if (perfToggleBtn) {
        perfToggleBtn.classList.add('text-emerald-300', 'border-emerald-500/40');
        perfToggleBtn.classList.remove('text-cyan-300', 'border-cyan-500/40');
      }
    } else {
      document.body.classList.remove('eco-mode');
      if (perfIcon) perfIcon.textContent = '⚡';
      if (perfText) perfText.textContent = 'Cinematic 3D';
      if (perfToggleBtn) {
        perfToggleBtn.classList.remove('text-emerald-300', 'border-emerald-500/40');
        perfToggleBtn.classList.add('text-cyan-300', 'border-cyan-500/40');
      }
    }
  }

  if (perfToggleBtn) {
    perfToggleBtn.addEventListener('click', () => {
      const isEco = !document.body.classList.contains('eco-mode');
      applyPerformanceMode(isEco);
      localStorage.setItem('deepan_perf_mode', isEco ? 'eco' : 'cinematic');
      showToast(isEco ? 'Eco Mode active: 3D load minimized for maximum performance & battery life.' : 'Cinematic 3D active: Full visual fidelity & dynamic parallax engaged.', 'success');
      if (window.soundEngine) window.soundEngine.playPulse();
    });
  }
  initPerformanceMode();

  // 5. Navigation Bar Dynamics on Scroll & Active Section Spy
  const headerNav = document.querySelector('.nav-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    // Header frosted glass on scroll
    if (headerNav) {
      if (scrollY > 50) {
        headerNav.classList.add('nav-scrolled');
      } else {
        headerNav.classList.remove('nav-scrolled');
      }
    }

    // Active Section Spy
    let current = '';
    sections.forEach((section) => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 160;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = sectionId;
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('mobile-open');
    });
    navLinks.forEach((l) => {
      l.addEventListener('click', () => navMenu.classList.remove('mobile-open'));
    });
  }

  // 6. Download the latest resume image
  window.downloadResumeFile = function () {
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", "https://res.cloudinary.com/durp4i12/image/upload/fl_attachment:Deepan-A-Resume/v1796734944/New_Resume_SDE_page-0001.jpg");
    downloadAnchor.setAttribute("download", "Deepan-A-Resume.jpg");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast("Deepan A's resume image download started.", "success");
  };

  // Attach to download buttons
  document.querySelectorAll('.download-resume-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.downloadResumeFile();
    });
  });

  // 8. Resume Modal Controller
  const resumeModal = document.getElementById('resume-modal');
  const openResumeBtns = document.querySelectorAll('.open-resume-modal');
  const closeResumeBtn = document.getElementById('close-resume-modal');
  const printResumeBtn = document.getElementById('print-resume-btn');

  openResumeBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (resumeModal) {
        resumeModal.classList.add('open');
        document.body.style.overflow = 'hidden';
        if (window.soundEngine) window.soundEngine.playChime('success');
      }
    });
  });

  function closeResume() {
    if (resumeModal) {
      resumeModal.classList.remove('open');
      document.body.style.overflow = '';
      if (window.soundEngine) window.soundEngine.playClick();
    }
  }

  if (closeResumeBtn) closeResumeBtn.addEventListener('click', closeResume);
  if (resumeModal) {
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) closeResume();
    });
  }

  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // 9. Contact Form Controller with Live Validation & Toast
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const msgInput = document.getElementById('contact-message');
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      if (!nameInput.value.trim() || !emailInput.value.trim() || !msgInput.value.trim()) {
        showToast('Please fill out all required fields.', 'error');
        return;
      }

      if (!emailInput.validity.valid) {
        showToast('Please provide a valid email address.', 'error');
        return;
      }

      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = `<span>Transmitting Dispatch...</span>`;
      submitBtn.disabled = true;

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            message: msgInput.value.trim()
          })
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.error || 'Unable to send your message.');
        }

        submitBtn.innerHTML = `<span>Dispatched Successfully ✓</span>`;
        if (window.soundEngine) window.soundEngine.playChime('success');
        showToast(`Thank you, ${escapeHtml(nameInput.value)}! Your message has been sent.`, 'success');
        contactForm.reset();
      } catch (error) {
        console.error('Contact form submission failed:', error);
        showToast(error.message || 'Unable to send your message. Please try again.', 'error');
      } finally {
        submitBtn.innerHTML = originalBtnText;
        submitBtn.disabled = false;
      }
    });
  }

  // Copy Email to Clipboard
  window.copyEmail = function () {
    navigator.clipboard.writeText('deepandeepan52594@gmail.com').then(() => {
      showToast('Email address copied: deepandeepan52594@gmail.com', 'success');
      if (window.soundEngine) window.soundEngine.playClick();
    });
  };

  // Toast Notification Helper
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl border backdrop-blur-md shadow-2xl flex items-center gap-3 transition-all duration-300 transform translate-y-4 opacity-0 text-sm font-sans ${
      type === 'success' 
        ? 'bg-[#0b1523]/90 text-cyan-200 border-cyan-500/40 shadow-cyan-500/10' 
        : 'bg-[#230b0b]/90 text-red-200 border-red-500/40 shadow-red-500/10'
    }`;

    toast.innerHTML = `
      <span class="text-base">${type === 'success' ? '⚡' : '⚠️'}</span>
      <span>${message}</span>
    `;

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-4', 'opacity-0');
      toast.classList.add('translate-y-0', 'opacity-100');
    });

    setTimeout(() => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-4', 'opacity-0');
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  function escapeHtml(string) {
    const div = document.createElement('div');
    div.textContent = string;
    return div.innerHTML;
  }

  // Apple-style depth reveal: progressively uncover content as it enters the viewport.
  const revealTargets = document.querySelectorAll(
    '.section-container .section-label, .section-container h2, .section-container h3, .glass-card-interactive, .project-3d-card, .glass-panel, .timeline-item'
  );
  revealTargets.forEach((element) => element.classList.add('scroll-reveal'));

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealTargets.forEach((element) => revealObserver.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
  }

  let scrollFrame = 0;
  window.addEventListener('scroll', () => {
    if (scrollFrame || document.body.classList.contains('eco-mode')) return;
    scrollFrame = requestAnimationFrame(() => {
      const viewportCenter = window.innerHeight * 0.5;
      document.querySelectorAll('.section-container').forEach((section) => {
        const rect = section.getBoundingClientRect();
        const distance = (rect.top + rect.height * 0.5 - viewportCenter) / window.innerHeight;
        section.style.setProperty('--section-depth', `${Math.max(-1, Math.min(1, distance))}`);
      });
      scrollFrame = 0;
    });
  }, { passive: true });
});

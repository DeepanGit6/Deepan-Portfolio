/**
 * PageTransitions - Quantum Warp & Holographic Portal Navigation System
 * Replaces standard vertical swipes with a cinematic 3D speed-line warp tunnel,
 * perspective section reveals, and a floating futuristic Cyber Navigation HUD.
 */

(function () {
  const sections = [
    { id: 'hero', num: '00', name: 'NEXUS / HERO' },
    { id: 'about', num: '01', name: 'DISCOVERY / ABOUT' },
    { id: 'skills', num: '02', name: 'CORE CAPABILITIES' },
    { id: 'projects', num: '03', name: 'CODE IN PRODUCTION' },
    { id: 'education', num: '04', name: 'CREDENTIALS & PATH' },
    { id: 'contact', num: '05', name: 'COLLABORATION' }
  ];

  let currentSectionIndex = 0;
  let isWarping = false;

  // Warp Overlay Elements
  let warpCanvas, warpCtx;
  let warpStars = [];
  const STAR_COUNT = 240;

  function initWarpCanvas() {
    warpCanvas = document.getElementById('quantum-warp-canvas');
    if (!warpCanvas) {
      warpCanvas = document.createElement('canvas');
      warpCanvas.id = 'quantum-warp-canvas';
      warpCanvas.className = 'fixed inset-0 pointer-events-none z-[9990] opacity-0 transition-opacity duration-300';
      document.body.appendChild(warpCanvas);
    }
    warpCtx = warpCanvas.getContext('2d');

    function resize() {
      warpCanvas.width = window.innerWidth;
      warpCanvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Generate stars for warp speed lines
    warpStars = Array.from({ length: STAR_COUNT }, () => ({
      x: (Math.random() - 0.5) * window.innerWidth * 2,
      y: (Math.random() - 0.5) * window.innerHeight * 2,
      z: Math.random() * 1000 + 100,
      prevZ: 1000,
      color: Math.random() > 0.4 ? '#00f2fe' : (Math.random() > 0.5 ? '#7f00ff' : '#00f5a0')
    }));
  }

  // Trigger Quantum Warp Tunnel Animation
  function triggerQuantumWarp(targetSectionId, callback) {
    if (isWarping) return;
    isWarping = true;

    if (window.soundEngine) {
      window.soundEngine.playPulse();
    }

    const overlay = warpCanvas;
    overlay.style.opacity = '1';
    overlay.style.pointerEvents = 'all';

    // Flash scanline aperture
    const shutter = document.getElementById('cyber-shutter');
    if (shutter) {
      shutter.classList.add('shutter-active');
    }

    let speed = 40;
    let frame = 0;
    const maxFrames = 30;

    function renderWarp() {
      frame++;
      warpCtx.fillStyle = 'rgba(7, 9, 14, 0.35)';
      warpCtx.fillRect(0, 0, warpCanvas.width, warpCanvas.height);

      const cx = warpCanvas.width / 2;
      const cy = warpCanvas.height / 2;

      warpStars.forEach((star) => {
        star.prevZ = star.z;
        star.z -= speed;
        if (star.z <= 10) {
          star.z = 1000;
          star.prevZ = 1000;
          star.x = (Math.random() - 0.5) * warpCanvas.width * 2;
          star.y = (Math.random() - 0.5) * warpCanvas.height * 2;
        }

        const k = 400 / star.z;
        const px = star.x * k + cx;
        const py = star.y * k + cy;

        const prevK = 400 / star.prevZ;
        const prevPx = star.x * prevK + cx;
        const prevPy = star.y * prevK + cy;

        warpCtx.strokeStyle = star.color;
        warpCtx.lineWidth = Math.min(3.5, (1000 - star.z) / 250);
        warpCtx.beginPath();
        warpCtx.moveTo(prevPx, prevPy);
        warpCtx.lineTo(px, py);
        warpCtx.stroke();
      });

      if (frame < maxFrames) {
        requestAnimationFrame(renderWarp);
      } else {
        // Complete transition
        const targetEl = document.getElementById(targetSectionId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'auto' });
          applyPerspectiveReveal(targetEl);
        }

        if (callback) callback();

        setTimeout(() => {
          overlay.style.opacity = '0';
          overlay.style.pointerEvents = 'none';
          if (shutter) shutter.classList.remove('shutter-active');
          isWarping = false;
          if (window.soundEngine) window.soundEngine.playChime('success');
        }, 150);
      }
    }

    renderWarp();
  }

  // 3D Perspective card reveal when entering a section
  function applyPerspectiveReveal(sectionEl) {
    const cards = sectionEl.querySelectorAll('.glass-card-interactive, .project-card, .glass-panel, .timeline-track');
    cards.forEach((card, idx) => {
      card.classList.remove('perspective-enter');
      void card.offsetWidth; // Trigger reflow
      card.style.animationDelay = `${idx * 0.08}s`;
      card.classList.add('perspective-enter');
    });
  }

  // Floating Cyber Navigation HUD
  function updateHUD(idx) {
    currentSectionIndex = idx;
    const hudNum = document.getElementById('hud-section-num');
    const hudName = document.getElementById('hud-section-name');
    const hudDots = document.querySelectorAll('.hud-dot');

    const s = sections[idx];
    if (hudNum) hudNum.textContent = s.num;
    if (hudName) hudName.textContent = s.name;

    hudDots.forEach((dot, dIdx) => {
      if (dIdx === idx) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  function goToSection(idx) {
    if (idx < 0) idx = 0;
    if (idx >= sections.length) idx = sections.length - 1;
    if (idx === currentSectionIndex && !isWarping) return;

    const target = sections[idx];
    triggerQuantumWarp(target.id, () => {
      updateHUD(idx);
    });
  }

  function initHUD() {
    const prevBtn = document.getElementById('hud-prev-btn');
    const nextBtn = document.getElementById('hud-next-btn');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentSectionIndex > 0) {
          goToSection(currentSectionIndex - 1);
        } else {
          goToSection(sections.length - 1);
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (currentSectionIndex < sections.length - 1) {
          goToSection(currentSectionIndex + 1);
        } else {
          goToSection(0);
        }
      });
    }

    // Attach click to nav links for warp transition
    document.querySelectorAll('.nav-link, a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#') && href.length > 1) {
          const targetId = href.substring(1);
          const foundIdx = sections.findIndex(s => s.id === targetId);
          if (foundIdx !== -1) {
            e.preventDefault();
            goToSection(foundIdx);
          }
        }
      });
    });

    // Observe scroll position to update HUD coordinates
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !isWarping) {
          const id = entry.target.getAttribute('id');
          const foundIdx = sections.findIndex(s => s.id === id);
          if (foundIdx !== -1) {
            updateHUD(foundIdx);
          }
        }
      });
    }, { threshold: 0.35 });

    sections.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    // Keyboard Arrow navigation (Up/Left = Prev, Down/Right = Next)
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'PageDown' || (e.altKey && e.key === 'ArrowDown')) {
        e.preventDefault();
        goToSection(currentSectionIndex + 1);
      } else if (e.key === 'PageUp' || (e.altKey && e.key === 'ArrowUp')) {
        e.preventDefault();
        goToSection(currentSectionIndex - 1);
      }
    });
  }

  // Keyboard shortcut hint toast
  document.addEventListener('DOMContentLoaded', () => {
    initWarpCanvas();
    initHUD();
  });

  window.pageTransitions = {
    goToSection,
    triggerQuantumWarp
  };
})();

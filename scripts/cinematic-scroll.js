(function () {
  const root = document.documentElement;
  const sections = Array.from(document.querySelectorAll('.section-container'));
  let frame = 0;
  let timelineSteps = [];

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function updateScrollEffects() {
    frame = 0;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    root.style.setProperty('--page-progress', progress.toFixed(4));
    root.style.setProperty('--page-depth', clamp(progress - 0.5, -0.5, 0.5).toFixed(4));

    const viewportCenter = window.innerHeight * 0.5;

    sections.forEach((section) => {
      section.classList.add('is-cinematic');
      const title = section.querySelector('.section-title');
      if (title) title.classList.add('is-cinematic-title');

      const sectionCenter = section.offsetTop - window.scrollY + section.offsetHeight * 0.5;
      const distance = clamp((sectionCenter - viewportCenter) / window.innerHeight, -1.5, 1.5);
      const depth = clamp(1 - Math.abs(distance), 0, 1);
      const enter = clamp(Math.abs(distance), 0, 1);
      section.style.setProperty('--section-distance', distance.toFixed(3));
      section.style.setProperty('--section-enter', enter.toFixed(3));
      section.style.setProperty('--section-depth', depth.toFixed(3));
      section.style.setProperty('--section-y', `${(distance * 8).toFixed(1)}px`);
      section.style.setProperty('--section-z', `${(distance * -12).toFixed(1)}px`);
      section.style.setProperty('--section-opacity', (1 - enter * 0.05).toFixed(3));
      section.style.setProperty('--section-blur', `${(enter * 0.35).toFixed(2)}px`);
      section.style.setProperty('--section-z-depth', `${(depth * 10).toFixed(1)}px`);
      section.style.setProperty('--title-y', `${(distance * -9).toFixed(1)}px`);
      section.style.setProperty('--title-z', `${(depth * 20).toFixed(1)}px`);
      section.style.setProperty('--title-accent', depth.toFixed(3));
    });

    timelineSteps.forEach((step) => {
      step.classList.add('is-cinematic-step');
      const rect = step.getBoundingClientRect();
      const section = step.closest('.section-container');
      const sectionY = Number.parseFloat(section?.style.getPropertyValue('--section-y')) || 0;
      const stepY = Number.parseFloat(step.style.getPropertyValue('--journey-y')) || 0;
      const stepTop = rect.top - sectionY - stepY;
      const reveal = clamp((window.innerHeight * 0.92 - stepTop) / (window.innerHeight * 0.8), 0, 1);
      step.classList.toggle('is-journey-focused', reveal > 0.98);
      step.style.setProperty('--journey-progress', reveal.toFixed(3));
      step.style.setProperty('--journey-y', `${((1 - reveal) * 20).toFixed(1)}px`);
      step.style.setProperty('--journey-tilt', `${((1 - reveal) * 2).toFixed(2)}deg`);
      step.style.setProperty('--journey-opacity', (0.58 + reveal * 0.42).toFixed(3));
      step.style.setProperty('--journey-blur', `${((1 - reveal) * 0.55).toFixed(2)}px`);
    });
  }

  function scheduleScrollEffects() {
    if (!frame) frame = requestAnimationFrame(updateScrollEffects);
  }

  window.addEventListener('scroll', scheduleScrollEffects, { passive: true });
  window.addEventListener('resize', scheduleScrollEffects, { passive: true });

  scheduleScrollEffects();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else {
      scheduleScrollEffects();
    }
  });

  const timeline = document.getElementById('journey-timeline-container');
  if (timeline) {
    const refreshTimeline = () => {
      timelineSteps = Array.from(timeline.querySelectorAll('.timeline-step'));
      scheduleScrollEffects();
    };
    new MutationObserver(refreshTimeline).observe(timeline, { childList: true });
    refreshTimeline();
  }
})();

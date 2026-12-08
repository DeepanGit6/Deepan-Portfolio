(function () {
  const container = document.getElementById('developer-avatar-container');
  if (!container) return;

  container.innerHTML = `
    <div class="profile-portrait" id="profile-portrait">
      <div class="portrait-glow"></div>
      <div class="portrait-frame">
        <img src="https://res.cloudinary.com/durp4i12/image/upload/v1796733750/photo_2026-03-05_20.36.35.jpg" alt="Deepan A" draggable="false">
        <div class="portrait-reflection"></div>
      </div>
      <div class="portrait-label">
        <span class="portrait-status"></span>
        <span>Deepan A</span>
      </div>
    </div>
  `;

  const portrait = document.getElementById('profile-portrait');
  const frame = portrait.querySelector('.portrait-frame');

  portrait.addEventListener('mousemove', (event) => {
    if (document.body.classList.contains('eco-mode')) return;
    const rect = portrait.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    frame.style.transform = `rotateY(${x * 9}deg) rotateX(${y * -7}deg) translateZ(18px)`;
  });

  portrait.addEventListener('mouseleave', () => {
    frame.style.transform = '';
  });
})();

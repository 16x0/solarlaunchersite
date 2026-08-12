/**
 * SOLAR Launcher — Web Experience & Planetary Canvas Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initSpaceCanvas();
  initFaqAccordion();
  initOsDetection();
});

/* 1. Atmospheric Space & Solar Orbit Canvas Engine */
function initSpaceCanvas() {
  const canvas = document.getElementById('space-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let mouseX = 0, mouseY = 0;
  let targetMouseX = 0, targetMouseY = 0;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  window.addEventListener('mousemove', (e) => {
    targetMouseX = (e.clientX - width / 2) * 0.04;
    targetMouseY = (e.clientY - height / 2) * 0.04;
  });

  // Stars Particle System
  const stars = [];
  const starCount = 85;
  for (let i = 0; i < starCount; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.2 + 0.3,
      alpha: Math.random() * 0.6 + 0.1,
      speed: Math.random() * 0.02 + 0.005,
      phase: Math.random() * Math.PI * 2
    });
  }

  // Planetary Orbits
  const planets = [
    { radius: 140, speed: 0.0006, angle: 0.8, size: 3.5, label: 'K-28', ring: false },
    { radius: 240, speed: 0.0004, angle: 2.2, size: 5.5, label: 'SOL-09', ring: true },
    { radius: 360, speed: 0.00025, angle: 4.1, size: 4.5, label: 'NV-104', ring: false },
    { radius: 520, speed: 0.00015, angle: 1.2, size: 6.5, label: 'XE-7', ring: false },
    { radius: 720, speed: 0.00009, angle: 3.5, size: 7.5, label: 'ORIGIN-B', ring: true }
  ];

  let lastTime = performance.now();

  function render(time) {
    const delta = time - lastTime;
    lastTime = time;

    // Smooth mouse parallax interpolation
    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;

    ctx.clearRect(0, 0, width, height);

    const centerX = width * 0.65 + mouseX;
    const centerY = height * 0.45 + mouseY;

    // 1. Draw Starfield
    for (let star of stars) {
      star.phase += star.speed;
      const currentAlpha = star.alpha + Math.sin(star.phase) * 0.15;
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, currentAlpha)})`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Draw Center Sun Core & Ambient Glow
    const sunGrad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 320);
    sunGrad.addColorStop(0, 'rgba(255, 255, 255, 0.07)');
    sunGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.02)');
    sunGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 320, 0, Math.PI * 2);
    ctx.fill();

    // Central Sun Star
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#070708';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // 3. Draw Orbit Rings & Planets
    ctx.font = '9px "JetBrains Mono", monospace';

    for (let p of planets) {
      p.angle += p.speed * (delta || 16);

      // Orbit Ring
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(centerX, centerY, p.radius, 0, Math.PI * 2);
      ctx.stroke();

      // Planet Position
      const px = centerX + Math.cos(p.angle) * p.radius;
      const py = centerY + Math.sin(p.angle) * p.radius;

      // Planet Body
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.beginPath();
      ctx.arc(px, py, p.size, 0, Math.PI * 2);
      ctx.fill();

      // Planet Ring (if any)
      if (p.ring) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.ellipse(px, py, p.size * 2.2, p.size * 0.8, Math.PI / 4, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Planet Label
      ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.fillText(p.label, px + p.size + 6, py + 3);
    }

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

/* 2. FAQ Accordion */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(i => i.classList.remove('open'));
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

/* 4. OS Detection & Auto-Download Setup */
function initOsDetection() {
  const osSubtext = document.getElementById('os-subtext');
  const downloadBtn = document.getElementById('main-download-btn');
  if (!osSubtext || !downloadBtn) return;

  const userAgent = window.navigator.userAgent.toLowerCase();
  const isWindows = userAgent.includes('win');
  const isMac = userAgent.includes('mac');
  const isLinux = userAgent.includes('linux');

  if (isWindows) {
    osSubtext.textContent = 'Windows 10 / 11 (64-bit) • SolarSetup.exe';
    downloadBtn.href = 'SolarSetup.exe';
  } else if (isMac) {
    osSubtext.textContent = 'macOS (Apple Silicon / Intel) • Solar.dmg (Coming Soon)';
  } else if (isLinux) {
    osSubtext.textContent = 'Linux (x86_64) • Solar.AppImage (Coming Soon)';
  }
}

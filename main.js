// Footer year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Three Areas filter tabs
const areaTabs = document.querySelectorAll('.area-tab');
const areaCards = document.querySelectorAll('.area-card');

areaTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const view = tab.dataset.view;

    areaTabs.forEach((t) => {
      t.classList.toggle('active', t === tab);
      t.setAttribute('aria-selected', String(t === tab));
    });

    areaCards.forEach((card) => {
      const area = card.dataset.area;
      if (view === 'all') {
        card.classList.toggle('hidden', area === 'triptych');
      } else {
        card.classList.toggle('hidden', area !== view);
      }
    });
  });
});

// Copy email button
const copyBtn = document.getElementById('copy-email-btn');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const email = 'anthonybarreto32@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Copied';
      setTimeout(() => {
        copyBtn.textContent = 'Copy Email';
      }, 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

// Subtle interactive luminous filament network in hero background
const canvas = document.getElementById('filament-canvas');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (canvas && !prefersReduced) {
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let nodes = [];
  const pointer = { x: -999, y: -999 };

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = canvas.width = rect.width;
    height = canvas.height = rect.height;
    const count = Math.min(46, Math.max(22, Math.floor((width * height) / 26000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: 1.4 + Math.random() * 1.4,
    }));
  }

  canvas.parentElement.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
  });

  canvas.parentElement.addEventListener('mouseleave', () => {
    pointer.x = -999;
    pointer.y = -999;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;

      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 155) {
          const alpha = (1 - dist / 155) * 0.22;
          ctx.strokeStyle = `rgba(78, 230, 212, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      const pDist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
      if (pDist < 180) {
        const alpha = (1 - pDist / 180) * 0.35;
        ctx.strokeStyle = `rgba(216, 236, 240, ${alpha})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
      }

      ctx.fillStyle = 'rgba(130, 236, 224, 0.55)';
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  draw();
}

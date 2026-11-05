/**
 * ZOVA CREATIVES — Launching Very Soon
 * 3D Mouse Parallax, Dynamic Particle System, Live Countdown & Ambient Audio
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. Live Countdown Engine (Configured to 19 Days Launch Window)
     ========================================================================== */
  const STORAGE_KEY = 'zova_launch_timestamp_19d';
  // Remove legacy key if present from previous sessions
  localStorage.removeItem('zova_launch_timestamp');

  let targetTimestamp = localStorage.getItem(STORAGE_KEY);

  if (!targetTimestamp) {
    // 19 days remaining countdown
    const offsetMs = (19 * 24 * 3600 + 23 * 3600 + 59 * 60 + 59) * 1000;
    targetTimestamp = Date.now() + offsetMs;
    localStorage.setItem(STORAGE_KEY, targetTimestamp);
  } else {
    targetTimestamp = parseInt(targetTimestamp, 10);
    if (targetTimestamp <= Date.now()) {
      targetTimestamp = Date.now() + (19 * 24 * 3600 * 1000);
      localStorage.setItem(STORAGE_KEY, targetTimestamp);
    }
  }

  const daysEl = document.getElementById('days-val');
  const hoursEl = document.getElementById('hours-val');
  const minutesEl = document.getElementById('minutes-val');
  const secondsEl = document.getElementById('seconds-val');

  let prevVals = { days: '', hours: '', minutes: '', seconds: '' };

  function updateCountdown() {
    const now = Date.now();
    const diff = Math.max(0, targetTimestamp - now);

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    const pad = (n) => String(n).padStart(2, '0');

    const formatted = {
      days: pad(d),
      hours: pad(h),
      minutes: pad(m),
      seconds: pad(s)
    };

    function setUnit(el, key) {
      if (!el) return;
      if (prevVals[key] !== formatted[key]) {
        el.textContent = formatted[key];
        el.classList.remove('tick-anim');
        void el.offsetWidth; // Force CSS reflow
        el.classList.add('tick-anim');
        prevVals[key] = formatted[key];
      }
    }

    setUnit(daysEl, 'days');
    setUnit(hoursEl, 'hours');
    setUnit(minutesEl, 'minutes');
    setUnit(secondsEl, 'seconds');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);


  /* ==========================================================================
     2. Interactive Canvas Particle Field (Floating Stars & Embers)
     ========================================================================== */
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let burstParticles = [];
  let mouse = { x: -2000, y: -2000, radius: 160 };

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class FloatingParticle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * canvas.width;
      this.y = initial ? Math.random() * canvas.height : canvas.height + 15;
      this.size = Math.random() * 2.6 + 1.2;
      this.baseSpeedY = Math.random() * 0.45 + 0.2;
      this.vy = -this.baseSpeedY;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.sway = Math.random() * Math.PI * 2;
      this.swaySpeed = Math.random() * 0.02 + 0.01;
      this.opacity = Math.random() * 0.65 + 0.25;
      this.isPurple = Math.random() > 0.45;
      this.color = this.isPurple ? '192, 132, 252' : '240, 245, 255';
      this.pulse = Math.random() * 0.015 + 0.005;
      this.pulseDir = 1;
    }

    update() {
      this.sway += this.swaySpeed;
      this.x += this.vx + Math.sin(this.sway) * 0.45;
      this.y += this.vy;

      // Mouse repulsion physics
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < mouse.radius && dist > 0) {
        const force = (mouse.radius - dist) / mouse.radius;
        const angle = Math.atan2(dy, dx);
        this.vx -= Math.cos(angle) * force * 1.8;
        this.vy -= Math.sin(angle) * force * 1.8;
      }

      // Air resistance damping
      this.vx *= 0.94;
      if (this.vy > -this.baseSpeedY) {
        this.vy -= 0.05;
      }

      // Shimmer & twinkle
      this.opacity += this.pulse * this.pulseDir;
      if (this.opacity > 0.85 || this.opacity < 0.2) {
        this.pulseDir *= -1;
      }

      // Wrap around bounds
      if (this.y < -20 || this.x < -30 || this.x > canvas.width + 30) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
      ctx.shadowColor = `rgba(${this.color}, 0.9)`;
      ctx.shadowBlur = this.size * 4;
      ctx.fill();
      ctx.restore();
    }
  }

  // Click burst particle class
  class SparkParticle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4.5 + 1.5;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.size = Math.random() * 3 + 1.5;
      this.alpha = 1;
      this.decay = Math.random() * 0.025 + 0.015;
      this.color = Math.random() > 0.3 ? '216, 180, 254' : '255, 255, 255';
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vx *= 0.95;
      this.vy *= 0.95;
      this.alpha -= this.decay;
    }

    draw() {
      if (this.alpha <= 0) return;
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
      ctx.shadowColor = `rgba(${this.color}, 0.9)`;
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.restore();
    }
  }

  // Populate floating particles
  const count = Math.min(110, Math.max(45, Math.floor(window.innerWidth / 15)));
  for (let i = 0; i < count; i++) {
    particles.push(new FloatingParticle());
  }

  // Animation Loop
  function renderParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let p of particles) {
      p.update();
      p.draw();
    }

    // Render & clean up click bursts
    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const sp = burstParticles[i];
      sp.update();
      sp.draw();
      if (sp.alpha <= 0) {
        burstParticles.splice(i, 1);
      }
    }

    requestAnimationFrame(renderParticles);
  }
  renderParticles();

  // Mouse move updates particle interactive position
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = -2000;
    mouse.y = -2000;
  });

  // Click creates an explosive burst of glowing starlight embers
  window.addEventListener('click', (e) => {
    // Avoid creating burst when clicking on interactive forms/buttons
    if (e.target.closest('button, input, select, a')) return;
    for (let i = 0; i < 18; i++) {
      burstParticles.push(new SparkParticle(e.clientX, e.clientY));
    }
  });


  /* ==========================================================================
     3. 3D Multi-Layer Mouse Parallax System
     Smooth depth camera motion across background mountain, fog & content
     ========================================================================== */
  const mountainLayer = document.getElementById('bg-mountain');
  const fogWrapper = document.getElementById('fog-wrapper');
  const parallaxWrapper = document.getElementById('parallax-container');
  const heroTiltCard = document.getElementById('hero-tilt-card');
  const countdownCard = document.getElementById('countdown-card');

  let targetNormX = 0;
  let targetNormY = 0;
  let currentNormX = 0;
  let currentNormY = 0;

  window.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 768) return;
    // Normalized coordinates from -1.0 to +1.0
    targetNormX = (e.clientX / window.innerWidth) * 2 - 1;
    targetNormY = (e.clientY / window.innerHeight) * 2 - 1;
  });

  function animateParallax() {
    // Smooth LERP interpolation (0.08 produces silky camera lag)
    currentNormX += (targetNormX - currentNormX) * 0.08;
    currentNormY += (targetNormY - currentNormY) * 0.08;

    // 1. Mountain Layer: Inverse depth displacement with generous bleed scale
    if (mountainLayer) {
      const mx = -currentNormX * 26;
      const my = -currentNormY * 18;
      mountainLayer.style.transform = `translate3d(${mx}px, ${my}px, 0) scale(1.08)`;
    }

    // 2. Fog Clouds Layer: Intermediate depth plane
    if (fogWrapper) {
      const fx = -currentNormX * 14;
      const fy = -currentNormY * 10;
      fogWrapper.style.transform = `translate3d(${fx}px, ${fy}px, 0)`;
    }

    // 3. Main Content Container: Forward 3D rotation & translation with self-contained perspective
    if (parallaxWrapper) {
      const px = currentNormX * 14;
      const py = currentNormY * 10;
      const rotY = currentNormX * 4;
      const rotX = -currentNormY * 3;
      parallaxWrapper.style.transform = `perspective(1200px) translate3d(${px}px, ${py}px, 0) rotateY(${rotY}deg) rotateX(${rotX}deg)`;
    }

    // 4. Signature Countdown Numbers: 3D Holographic pop
    if (countdownCard) {
      const cx = currentNormX * 8;
      const cy = currentNormY * 6;
      countdownCard.style.transform = `translate3d(${cx}px, ${cy}px, 30px)`;
    }

    requestAnimationFrame(animateParallax);
  }
  animateParallax();


  /* ==========================================================================
     4. Newsletter & Early Access VIP Modal
     ========================================================================== */
  const newsletterForm = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('email-input');
  const formFeedback = document.getElementById('form-feedback');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();

      if (!validateEmail(email)) {
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = 'Please enter a valid email address.';
        return;
      }

      formFeedback.className = 'form-feedback success';
      formFeedback.textContent = "You're on the list! We'll notify you the moment Zova Creatives goes live.";
      showToast("Access confirmed! Welcome to Zova Creatives.");
      emailInput.value = '';

      setTimeout(() => {
        formFeedback.textContent = '';
      }, 7000);
    });
  }

  const notifyOpenBtn = document.getElementById('notify-open-btn');
  const contactModal = document.getElementById('contact-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalForm = document.getElementById('modal-form');
  const modalFeedback = document.getElementById('modal-feedback');

  if (notifyOpenBtn && contactModal) {
    notifyOpenBtn.addEventListener('click', () => {
      contactModal.classList.add('active');
    });

    modalCloseBtn.addEventListener('click', () => {
      contactModal.classList.remove('active');
    });

    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) {
        contactModal.classList.remove('active');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && contactModal.classList.contains('active')) {
        contactModal.classList.remove('active');
      }
    });

    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      modalFeedback.className = 'modal-feedback success';
      modalFeedback.textContent = 'VIP Request received. Our founding partners will contact you shortly.';
      showToast('VIP Premiere invitation reserved!');

      setTimeout(() => {
        contactModal.classList.remove('active');
        modalForm.reset();
        modalFeedback.textContent = '';
      }, 2500);
    });
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }


  /* ==========================================================================
     7. Toast Notification Handler
     ========================================================================== */
  const toast = document.getElementById('toast-notification');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    const msgEl = toast.querySelector('.toast-message');
    if (msgEl) msgEl.textContent = message;

    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }

});

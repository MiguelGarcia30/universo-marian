/**
 * ============================================================
 *  MOTOR VISUAL: UNIVERSO + ESTRELLAS + AURORA BOREAL
 *  Renderizado ligero en Canvas 2D con 60fps suaves en móvil
 * ============================================================
 */

(function () {
  const canvas = document.getElementById("universe-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let dpr = 1;
  let time = 0;
  let burstIntensity = 0;
  let scrollFactor = 0;

  const stars = [];
  const shootingStars = [];

  const AURORA_BANDS = [
    {
      yBase: 0.22,
      amplitude: 46,
      freq1: 0.0022,
      freq2: 0.0048,
      speed1: 0.00055,
      speed2: 0.0009,
      height: 240,
      colors: ["rgba(16, 185, 129, 0)", "rgba(52, 211, 153, 0.28)", "rgba(45, 212, 191, 0.16)", "rgba(56, 189, 248, 0)"],
      phase: 0.4,
    },
    {
      yBase: 0.30,
      amplitude: 58,
      freq1: 0.0018,
      freq2: 0.0036,
      speed1: 0.00042,
      speed2: 0.00075,
      height: 280,
      colors: ["rgba(45, 212, 191, 0)", "rgba(56, 189, 248, 0.22)", "rgba(167, 139, 250, 0.22)", "rgba(192, 132, 252, 0)"],
      phase: 2.1,
    },
    {
      yBase: 0.16,
      amplitude: 34,
      freq1: 0.0028,
      freq2: 0.0055,
      speed1: 0.00065,
      speed2: 0.0011,
      height: 190,
      colors: ["rgba(167, 139, 250, 0)", "rgba(192, 132, 252, 0.2)", "rgba(52, 211, 153, 0.18)", "rgba(16, 185, 129, 0)"],
      phase: 4.3,
    },
  ];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initStars();
  }

  function initStars() {
    stars.length = 0;
    const count = Math.min(180, Math.max(95, Math.floor((width * height) / 5200)));
    const tints = ["#ffffff", "#e0f2fe", "#ccfbf1", "#ede9fe", "#fef3c7"];

    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.45 + 0.35,
        baseAlpha: Math.random() * 0.65 + 0.25,
        twinkleSpeed: Math.random() * 0.025 + 0.008,
        twinkleOffset: Math.random() * Math.PI * 2,
        color: tints[Math.floor(Math.random() * tints.length)],
        depth: Math.random() * 0.5 + 0.2,
      });
    }
  }

  function spawnShootingStar(force = false) {
    if (!force && shootingStars.length > 1) return;
    const startX = Math.random() * width * 0.85 + width * 0.1;
    const startY = Math.random() * height * 0.35;
    const angle = Math.PI * 0.22 + Math.random() * 0.18;
    const speed = 7 + Math.random() * 5;

    shootingStars.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      length: 70 + Math.random() * 70,
      life: 1,
      decay: 0.018 + Math.random() * 0.012,
    });
  }

  function drawSky() {
    const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
    skyGrad.addColorStop(0, "#050b1f");
    skyGrad.addColorStop(0.45, "#071024");
    skyGrad.addColorStop(1, "#030612");
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);
  }

  function drawStars() {
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const twinkle = 0.5 + 0.5 * Math.sin(time * s.twinkleSpeed + s.twinkleOffset);
      const alpha = Math.min(1, s.baseAlpha * (0.55 + twinkle * 0.75) + burstIntensity * 0.2);
      const yPos = (s.y - scrollFactor * s.depth * 90 + height * 10) % height;

      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, yPos, s.r, 0, Math.PI * 2);
      ctx.fill();

      // Destello sutil en las estrellas más grandes
      if (s.r > 1.35 && twinkle > 0.72) {
        ctx.globalAlpha = alpha * 0.35;
        ctx.beginPath();
        ctx.arc(s.x, yPos, s.r * 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawAurora() {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    const step = width < 520 ? 12 : 16;
    const intensityBoost = 1 + burstIntensity * 0.9;

    for (let b = 0; b < AURORA_BANDS.length; b++) {
      const band = AURORA_BANDS[b];
      const baseY = height * band.yBase + Math.sin(scrollFactor * 2 + b) * 18;

      for (let x = -step; x <= width + step; x += step) {
        const wave1 = Math.sin(x * band.freq1 + time * band.speed1 * 60 + band.phase);
        const wave2 = Math.cos(x * band.freq2 - time * band.speed2 * 60 + band.phase * 1.4);
        const shimmer = 0.6 + 0.4 * Math.sin(x * 0.015 + time * 0.03 + b * 2);

        const ribbonY = baseY + (wave1 * 0.65 + wave2 * 0.35) * band.amplitude;
        const curtainHeight = band.height * (0.72 + shimmer * 0.45);

        // Cortina vertical de luz boreal
        const grad = ctx.createLinearGradient(x, ribbonY - curtainHeight * 0.35, x, ribbonY + curtainHeight * 0.65);
        grad.addColorStop(0, band.colors[0]);
        grad.addColorStop(0.35, band.colors[1]);
        grad.addColorStop(0.68, band.colors[2]);
        grad.addColorStop(1, band.colors[3]);

        ctx.globalAlpha = Math.min(0.95, (0.42 + shimmer * 0.45) * intensityBoost);
        ctx.fillStyle = grad;
        ctx.fillRect(x, ribbonY - curtainHeight * 0.35, step + 2, curtainHeight);
      }
    }

    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function drawShootingStars() {
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      st.x += st.vx;
      st.y += st.vy;
      st.life -= st.decay;

      if (st.life <= 0) {
        shootingStars.splice(i, 1);
        continue;
      }

      const tailX = st.x - (st.vx / Math.hypot(st.vx, st.vy)) * st.length;
      const tailY = st.y - (st.vy / Math.hypot(st.vx, st.vy)) * st.length;

      const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
      grad.addColorStop(0, `rgba(255, 255, 255, ${st.life})`);
      grad.addColorStop(0.3, `rgba(94, 234, 212, ${st.life * 0.65})`);
      grad.addColorStop(1, "rgba(167, 139, 250, 0)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();
    }
  }

  function animate() {
    time += 1;
    if (burstIntensity > 0.002) {
      burstIntensity *= 0.965;
    } else {
      burstIntensity = 0;
    }

    // Estrellas fugaces ocasionales
    if (Math.random() < 0.0045) {
      spawnShootingStar();
    }

    drawSky();
    drawAurora();
    drawStars();
    drawShootingStars();

    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resize);
  window.addEventListener(
    "scroll",
    () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollFactor = window.scrollY / maxScroll;
    },
    { passive: true }
  );

  // API pública para efectos especiales (ej. al tocar la estrella de apertura)
  window.AuroraEngine = {
    triggerBurst() {
      burstIntensity = 1.0;
      spawnShootingStar(true);
      setTimeout(() => spawnShootingStar(true), 260);
    },
  };

  resize();
  animate();
})();

// Minimal, attractive celebration: ring ripple + sparkles (no canvas/heavy DOM)
export const celebrateAt = (clientX: number, clientY: number) => {
  if (typeof document === 'undefined') return;
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.pointerEvents = 'none';
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const COLORS = ['#fb7185', '#f59e0b', '#22c55e', '#38bdf8', '#a78bfa'];
  const gravity = 0.18;
  const friction = 0.985;
  const particleCount = 140;
  const trailLength = 6;

  type Particle = {
    x: number; y: number; vx: number; vy: number; color: string; size: number; life: number; maxLife: number; trail: {x:number;y:number;}[]
  };
  const particles: Particle[] = [];
  for (let i = 0; i < particleCount; i++) {
    const angle = (i / particleCount) * Math.PI * 2 + Math.random() * 0.2;
    const speed = 4 + Math.random() * 5;
    particles.push({
      x: clientX,
      y: clientY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      color: COLORS[i % COLORS.length],
      size: 2 + Math.random() * 2.5,
      life: 0,
      maxLife: 900 + Math.random() * 500,
      trail: []
    });
  }

  // Central ring pulse
  let ringR = 0;
  const ringMax = 90;

  const start = performance.now();
  const draw = (now: number) => {
    const elapsed = now - start;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // ring
    ringR = Math.min(ringMax, ringR + 3.6);
    ctx.beginPath();
    ctx.arc(clientX, clientY, ringR, 0, Math.PI * 2);
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent') || '#fff';
    ctx.globalAlpha = 1 - ringR / ringMax;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.globalAlpha = 1;

    particles.forEach((p) => {
      p.vy += gravity;
      p.vx *= friction;
      p.vy *= friction;
      p.x += p.vx;
      p.y += p.vy;
      p.life += 16;

      p.trail.push({ x: p.x, y: p.y });
      if (p.trail.length > trailLength) p.trail.shift();

      // trail line
      ctx.beginPath();
      for (let i = 0; i < p.trail.length - 1; i++) {
        const a = p.trail[i];
        const b = p.trail[i + 1];
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
      }
      ctx.strokeStyle = p.color;
      ctx.globalAlpha = 0.6;
      ctx.stroke();
      ctx.globalAlpha = 1;

      // particle body
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });

    if (elapsed < 1400) requestAnimationFrame(draw);
    else canvas.remove();
  };
  requestAnimationFrame(draw);

  if ('vibrate' in navigator) {
    try { navigator.vibrate(50); } catch {}
  }
};

// Full screen variant for future use
export const celebrateFullScreen = () => {
  celebrateAt(Math.floor(window.innerWidth / 2), Math.floor(window.innerHeight / 2));
};



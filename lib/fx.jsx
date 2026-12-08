/* Efeitos visuais leves, sem dependências */

export function confetti(count = 140) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas");
  c.className = "confetti";
  const dpr = window.devicePixelRatio || 1;
  c.width = innerWidth * dpr;
  c.height = innerHeight * dpr;
  document.body.appendChild(c);
  const ctx = c.getContext("2d");
  ctx.scale(dpr, dpr);
  const colors = ["#ff3b4e", "#ffcc33", "#7c5cff", "#2ee6d6", "#22d39a", "#ff7a45"];
  const ps = Array.from({ length: count }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 200,
    y: innerHeight * 0.45,
    vx: (Math.random() - 0.5) * 16,
    vy: -Math.random() * 16 - 6,
    r: Math.random() * 6 + 4,
    a: Math.random() * Math.PI,
    va: (Math.random() - 0.5) * 0.3,
    c: colors[(Math.random() * colors.length) | 0],
  }));
  let t = 0;
  const step = () => {
    t++;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ps.forEach((p) => {
      p.vy += 0.45;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.a += p.va;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.a);
      ctx.globalAlpha = Math.max(0, 1 - t / 160);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
      ctx.restore();
    });
    if (t < 160) requestAnimationFrame(step);
    else c.remove();
  };
  requestAnimationFrame(step);
}

/* som curto de acerto / erro com Web Audio */
let actx = null;
export function blip(good) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = good ? [660, 880] : [220, 180];
    notes.forEach((f, i) => {
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = good ? "triangle" : "sawtooth";
      o.frequency.value = f;
      const t0 = actx.currentTime + i * 0.09;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(good ? 0.12 : 0.05, t0 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.16);
      o.connect(g).connect(actx.destination);
      o.start(t0);
      o.stop(t0 + 0.18);
    });
  } catch {}
}

/* anel de progresso SVG */
export function Ring({ size = 54, stroke = 5, pct = 0, track = "var(--glass2)", color = "url(#g-hot)" }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c - (Math.min(pct, 100) / 100) * c}
        style={{ transition: "stroke-dashoffset 1s cubic-bezier(.2,.8,.2,1)" }}
      />
    </svg>
  );
}

/* gradientes partilhados pelos anéis */
export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="g-hot" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff3b4e" />
          <stop offset=".5" stopColor="#ff7a45" />
          <stop offset="1" stopColor="#ffcc33" />
        </linearGradient>
        <linearGradient id="g-cool" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7c5cff" />
          <stop offset="1" stopColor="#2ee6d6" />
        </linearGradient>
        <linearGradient id="g-ok" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22d39a" />
          <stop offset="1" stopColor="#2ee6d6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

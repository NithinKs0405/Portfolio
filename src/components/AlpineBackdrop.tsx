import { useEffect, useRef } from 'react';

const IMG_W = 1344;
const IMG_H = 756;

// Exact spline points measured from hero-valley.jpg for the right-cliff waterfall
const WF_SPINE = [
  { x: 1192, y: 256, hw: 8 },
  { x: 1180, y: 310, hw: 11 },
  { x: 1173, y: 375, hw: 13 },
  { x: 1168, y: 445, hw: 16 },
  { x: 1164, y: 515, hw: 19 },
  { x: 1158, y: 585, hw: 24 },
  { x: 1132, y: 648, hw: 44 },
];

function sampleWaterfall(t: number) {
  const scaled = Math.max(0, Math.min(1, t)) * (WF_SPINE.length - 1);
  const idx = Math.min(WF_SPINE.length - 2, Math.floor(scaled));
  const f = scaled - idx;
  const a = WF_SPINE[idx];
  const b = WF_SPINE[idx + 1];
  return {
    x: a.x + (b.x - a.x) * f,
    y: a.y + (b.y - a.y) * f,
    hw: a.hw + (b.hw - a.hw) * f,
  };
}

/**
 * Arched rustic wooden pixel-art footbridge spanning the foreground river
 * strictly from x=520 to x=805 so Nithin walks smoothly up and over the deck.
 */
function PixelBridge() {
  // Deck curve: starts on left grass (520, 728), crests over water (662, 704), lands right grass (805, 728)
  const deckPts = '520,730 560,720 605,710 662,704 720,710 765,720 805,730';
  const posts = [528, 566, 608, 662, 716, 758, 797];
  const postTopY = [700, 691, 681, 676, 681, 691, 700];
  const planks = [536, 554, 572, 590, 608, 626, 644, 662, 680, 698, 716, 734, 752, 770, 788];

  return (
    <g aria-hidden="true">
      {/* Dark soft bridge shadow cast onto the blue stream */}
      <path
        d="M548,735 Q662,746 778,735 L772,724 Q662,718 552,724 Z"
        fill="rgba(18, 46, 70, 0.36)"
      />

      {/* Support pilings driven into the riverbanks */}
      <rect x="556" y="718" width="12" height="24" fill="#4f2f18" />
      <rect x="756" y="718" width="12" height="24" fill="#4f2f18" />
      <rect x="614" y="714" width="10" height="26" fill="#4a2b16" />
      <rect x="700" y="714" width="10" height="26" fill="#4a2b16" />

      {/* Back wooden guardrail (slightly darker for 3D depth) */}
      <polyline
        points="528,698 566,688 608,679 662,674 716,679 758,688 797,698"
        fill="none"
        stroke="#623a1e"
        strokeWidth="5"
        strokeLinejoin="round"
      />

      {/* Main arched timber deck & side fascia */}
      <path
        d="M520,730 Q662,694 805,730 L805,744 Q662,708 520,744 Z"
        fill="#7f4d28"
      />
      <path
        d="M520,726 Q662,690 805,726 L805,734 Q662,698 520,734 Z"
        fill="#b87c4a"
      />
      {/* Plank notch highlights across the bridge surface */}
      {planks.map((px) => {
        const u = (px - 520) / (805 - 520);
        const py = 728 - Math.sin(u * Math.PI) * 20;
        return (
          <rect
            key={px}
            x={px - 2}
            y={py}
            width="4"
            height="12"
            fill="#5e361a"
            opacity="0.72"
          />
        );
      })}

      {/* Under-arch beam shadow */}
      <path
        d="M532,742 Q662,708 794,742"
        fill="none"
        stroke="#462611"
        strokeWidth="4"
      />

      {/* Vertical front railing posts */}
      {posts.map((px, i) => (
        <g key={px}>
          <rect x={px - 4} y={postTopY[i]} width="8" height="32" fill="#704321" />
          <rect x={px - 4} y={postTopY[i]} width="8" height="4" fill="#c98e5b" />
          <rect x={px + 1} y={postTopY[i] + 4} width="3" height="28" fill="#543017" />
        </g>
      ))}

      {/* Front top & mid handrails */}
      <polyline
        points={deckPts
          .split(' ')
          .map((pt) => {
            const [px, py] = pt.split(',').map(Number);
            return `${px},${py - 28}`;
          })
          .join(' ')}
        fill="none"
        stroke="#a96e3d"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <polyline
        points={deckPts
          .split(' ')
          .map((pt) => {
            const [px, py] = pt.split(',').map(Number);
            return `${px},${py - 14}`;
          })
          .join(' ')}
        fill="none"
        stroke="#8d582e"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* Ground bank rock/grass anchor tufts at bridge ends */}
      <rect x="508" y="728" width="18" height="8" fill="#5e9e3c" />
      <rect x="512" y="732" width="14" height="6" fill="#73b549" />
      <rect x="798" y="728" width="18" height="8" fill="#5e9e3c" />
      <rect x="798" y="732" width="14" height="6" fill="#73b549" />
    </g>
  );
}

/**
 * Real flowing waterfall + plunge-pool spray + rising mist + gentle river sparkles
 * aligned pixel-perfectly to hero-valley.jpg using identical cover projection math.
 */
function WaterfallFx() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth || window.innerWidth;
      const h = parent.clientHeight || window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Falling vertical water streaks
    const streaks = Array.from({ length: 105 }, () => ({
      t: Math.random(),
      lane: (Math.random() - 0.5) * 1.75, // normalized width across waterfall spine
      speed: 0.42 + Math.random() * 0.48,
      len: 0.055 + Math.random() * 0.075,
      thick: 1.5 + Math.random() * 3.2,
      alpha: 0.25 + Math.random() * 0.58,
      cyan: Math.random() < 0.38,
    }));

    // Plunge-pool bouncing spray droplets
    const droplets = Array.from({ length: 30 }, () => ({
      life: Math.random(),
      speed: 0.8 + Math.random() * 0.9,
      ox: (Math.random() - 0.5) * 76,
      vx: (Math.random() - 0.5) * 44,
      vy: -(22 + Math.random() * 36),
      size: 1.6 + Math.random() * 2.4,
    }));

    // Soft rising mist clouds
    const mist = Array.from({ length: 16 }, () => ({
      life: Math.random(),
      ox: (Math.random() - 0.5) * 90,
      drift: -18 - Math.random() * 28,
      r: 22 + Math.random() * 26,
      speed: 0.16 + Math.random() * 0.12,
    }));

    // River shimmer sparkles near the foreground
    const glints = Array.from({ length: 16 }, () => ({
      phase: Math.random() * Math.PI * 2,
      y: 688 + Math.random() * 62,
      xOff: (Math.random() - 0.5) * 85,
      speed: 2.2 + Math.random() * 2.6,
    }));

    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0.001, (now - last) * 0.001));
      last = now;

      const parent = canvas.parentElement;
      if (!parent) return;
      const vw = parent.clientWidth;
      const vh = parent.clientHeight;
      ctx.clearRect(0, 0, vw, vh);

      // Exact match to object-fit: cover; object-position: center bottom
      const scale = Math.max(vw / IMG_W, vh / IMG_H);
      const offsetX = (vw - IMG_W * scale) / 2;
      const offsetY = vh - IMG_H * scale;
      const toX = (ix: number) => offsetX + ix * scale;
      const toY = (iy: number) => offsetY + iy * scale;

      // 1. Flowing continuous translucent water sheen
      ctx.save();
      for (const s of streaks) {
        s.t += (s.speed + s.t * 0.55) * dt;
        if (s.t > 1) {
          s.t -= 1;
          s.lane = (Math.random() - 0.5) * 1.75;
        }
        const p0 = sampleWaterfall(s.t);
        const p1 = sampleWaterfall(Math.min(1, s.t + s.len));
        const x0 = toX(p0.x + s.lane * p0.hw);
        const y0 = toY(p0.y);
        const x1 = toX(p1.x + s.lane * p1.hw * 1.05);
        const y1 = toY(p1.y);

        const fadeTop = Math.min(1, s.t / 0.08);
        const fadeBot = Math.min(1, (1 - s.t) / 0.14);
        const a = s.alpha * fadeTop * fadeBot;
        ctx.strokeStyle = s.cyan
          ? `rgba(205, 240, 255, ${a.toFixed(3)})`
          : `rgba(255, 255, 255, ${a.toFixed(3)})`;
        ctx.lineWidth = s.thick * scale;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Foaming lip crest where water spills over the right cliff edge
      const crestX = toX(1192);
      const crestY = toY(258);
      const crestPulse = 0.72 + Math.sin(now * 0.008) * 0.22;
      const crestGrad = ctx.createRadialGradient(
        crestX,
        crestY,
        0,
        crestX,
        crestY,
        18 * scale
      );
      crestGrad.addColorStop(0, `rgba(255, 255, 255, ${(0.8 * crestPulse).toFixed(3)})`);
      crestGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = crestGrad;
      ctx.beginPath();
      ctx.arc(crestX, crestY, 18 * scale, 0, Math.PI * 2);
      ctx.fill();

      // 3. Soft billowing mist puffs drifting off the plunge pool
      for (const m of mist) {
        m.life += m.speed * dt;
        if (m.life >= 1) {
          m.life -= 1;
          m.ox = (Math.random() - 0.5) * 90;
        }
        const mx = toX(1126 + m.ox + m.drift * m.life);
        const my = toY(646 - 48 * m.life);
        const mr = (m.r + m.life * 32) * scale;
        const ma = Math.sin(m.life * Math.PI) * 0.34;
        const g = ctx.createRadialGradient(mx, my, 0, mx, my, mr);
        g.addColorStop(0, `rgba(248, 252, 255, ${ma.toFixed(3)})`);
        g.addColorStop(1, 'rgba(248, 252, 255, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Sparkling splash droplets leaping up from the base pool
      for (const d of droplets) {
        d.life += d.speed * dt;
        if (d.life >= 1) {
          d.life -= 1;
          d.ox = (Math.random() - 0.5) * 76;
          d.vx = (Math.random() - 0.5) * 44;
          d.vy = -(22 + Math.random() * 36);
        }
        const u = d.life;
        const dx = toX(1128 + d.ox + d.vx * u);
        const dy = toY(648 + d.vy * u + 44 * u * u);
        const da = (1 - u) * 0.78;
        ctx.fillStyle = `rgba(255, 255, 255, ${da.toFixed(3)})`;
        ctx.fillRect(dx, dy, d.size * scale, d.size * scale);
      }

      // 5. Gentle river shimmer glints on the stream
      for (const g of glints) {
        const riverCenter = 665 + (g.y - 705) * 2.1;
        const pulse = Math.max(0, Math.sin(now * 0.001 * g.speed + g.phase));
        if (pulse < 0.25) continue;
        const gx = toX(riverCenter + g.xOff);
        const gy = toY(g.y);
        ctx.fillStyle = `rgba(255, 255, 255, ${(pulse * 0.6).toFixed(3)})`;
        ctx.fillRect(gx, gy, 8 * scale * pulse, 2.2 * scale);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="alpine-waterfall-canvas" aria-hidden="true" />;
}

/**
 * Wide U-shaped pixel-art Swiss alpine valley hero backdrop with:
 * - High-detail Lauterbrunnen background (including its two native handcrafted chalets)
 * - Rustic arched wooden footbridge over the winding river
 * - Real-time animated flowing waterfall, splash droplets & rising mist
 */
export function AlpineBackdrop() {
  return (
    <>
      <img
        src="/hero-valley.jpg"
        alt=""
        aria-hidden="true"
        className="alpine-backdrop-img pixelated"
      />
      <WaterfallFx />
      <svg
        className="alpine-overlay-svg pixelated"
        viewBox={`0 0 ${IMG_W} ${IMG_H}`}
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        {/* Sturdy arched wooden footbridge spanning the foreground river */}
        <PixelBridge />
      </svg>
    </>
  );
}

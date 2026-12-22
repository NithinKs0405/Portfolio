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
 * Pixel-art Swiss wooden chalet component scaled crisply inside the 1344x756 viewBox.
 */
function PixelChalet({ x, y, w = 158, flip = false }: { x: number; y: number; w?: number; flip?: boolean }) {
  const h = w * 0.62;
  const cx = x + w / 2;
  return (
    <g transform={flip ? `translate(${cx * 2}, 0) scale(-1, 1)` : undefined}>
      {/* Ground contact shadow */}
      <rect x={x + 2} y={y + h - 4} width={w + 4} height={9} fill="rgba(20, 42, 18, 0.34)" />

      {/* Chimney + soft smoke wisps */}
      <rect x={x + w * 0.68} y={y - 6} width={16} height={28} fill="#7d848d" />
      <rect x={x + w * 0.66} y={y - 10} width={20} height={6} fill="#5c626a" />
      <rect x={x + w * 0.71} y={y - 24} width={8} height={8} fill="#f4f8ff" opacity="0.65">
        <animate attributeName="y" values={`${y - 22};${y - 46}`} dur="4.2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.7;0" dur="4.2s" repeatCount="indefinite" />
      </rect>
      <rect x={x + w * 0.75} y={y - 30} width={10} height={10} fill="#f4f8ff" opacity="0.5">
        <animate attributeName="y" values={`${y - 28};${y - 56}`} dur="4.2s" begin="-2.1s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;0" dur="4.2s" begin="-2.1s" repeatCount="indefinite" />
      </rect>

      {/* Stone foundation base */}
      <rect x={x + 12} y={y + h - 22} width={w - 24} height={22} fill="#8a8f96" />
      <rect x={x + 12} y={y + h - 22} width={w - 24} height={4} fill="#6c7178" />
      {/* Stone block accents */}
      <rect x={x + 20} y={y + h - 14} width={18} height={6} fill="#9ea3aa" />
      <rect x={x + 56} y={y + h - 12} width={22} height={6} fill="#777c84" />
      <rect x={x + 104} y={y + h - 14} width={16} height={6} fill="#9ea3aa" />

      {/* Warm timber cabin walls */}
      <rect x={x + 14} y={y + h * 0.34} width={w - 28} height={h * 0.44} fill="#a36b3e" />
      {/* Horizontal wood log striations */}
      <rect x={x + 14} y={y + h * 0.42} width={w - 28} height={3} fill="#85522c" />
      <rect x={x + 14} y={y + h * 0.52} width={w - 28} height={3} fill="#85522c" />
      <rect x={x + 14} y={y + h * 0.62} width={w - 28} height={3} fill="#85522c" />
      <rect x={x + 14} y={y + h * 0.72} width={w - 28} height={3} fill="#764725" />

      {/* Darker shaded right gable wall */}
      <rect x={x + w * 0.66} y={y + h * 0.34} width={w * 0.25} height={h * 0.44} fill="#7d4e2b" />
      <rect x={x + w * 0.66} y={y + h - 22} width={w * 0.25} height={22} fill="#6e737a" />

      {/* Gable triangle under roof */}
      <polygon
        points={`${x + 14},${y + h * 0.34} ${x + w * 0.41},${y + 12} ${x + w * 0.66},${y + h * 0.34}`}
        fill="#955f35"
      />

      {/* Pitched dark slate roof with wide snowy-edge eaves */}
      <polygon
        points={`${x - 6},${y + h * 0.39} ${x + w * 0.42},${y - 2} ${x + w * 0.96},${y + h * 0.37} ${x + w * 0.94},${y + h * 0.45} ${x + w * 0.41},${y + 12} ${x - 2},${y + h * 0.45}`}
        fill="#443832"
      />
      {/* Highlight roof ridge & eaves trim */}
      <polygon
        points={`${x - 4},${y + h * 0.39} ${x + w * 0.42},${y - 2} ${x + w * 0.43},${y + 4} ${x + 1},${y + h * 0.42}`}
        fill="#665349"
      />
      <polygon
        points={`${x + w * 0.42},${y - 2} ${x + w * 0.96},${y + h * 0.37} ${x + w * 0.72},${y + h * 0.39} ${x + w * 0.41},${y + 10}`}
        fill="#53443c"
      />

      {/* Wooden balcony & railing */}
      <rect x={x + 10} y={y + h * 0.56} width={w * 0.58} height={6} fill="#6f4323" />
      <rect x={x + 10} y={y + h * 0.46} width={w * 0.58} height={4} fill="#8a552e" />
      {[0.08, 0.16, 0.24, 0.32, 0.4, 0.48, 0.56].map((f) => (
        <rect key={f} x={x + w * f} y={y + h * 0.49} width={4} height={9} fill="#5e371b" />
      ))}
      {/* Flower boxes along balcony */}
      <rect x={x + 22} y={y + h * 0.45} width={14} height={4} fill="#3f7d3a" />
      <rect x={x + 25} y={y + h * 0.43} width={4} height={3} fill="#ff6b6b" />
      <rect x={x + 56} y={y + h * 0.45} width={16} height={4} fill="#3f7d3a" />
      <rect x={x + 61} y={y + h * 0.43} width={4} height={3} fill="#ffd166" />

      {/* Warm glowing chalet windows */}
      <rect x={x + 26} y={y + h * 0.37} width={16} height={14} fill="#462b19" />
      <rect x={x + 29} y={y + h * 0.4} width={10} height={8} fill="#ffe082" />
      <rect x={x + 58} y={y + h * 0.37} width={16} height={14} fill="#462b19" />
      <rect x={x + 61} y={y + h * 0.4} width={10} height={8} fill="#ffd54f" />

      {/* Lower floor windows & timber door */}
      <rect x={x + 24} y={y + h * 0.65} width={18} height={14} fill="#462b19" />
      <rect x={x + 27} y={y + h * 0.68} width={12} height={8} fill="#ffdd75" />
      <rect x={x + 54} y={y + h * 0.64} width={16} height={28} fill="#512e16" />
      <rect x={x + 66} y={y + h * 0.77} width={3} height={3} fill="#ffd166" />
      <rect x={x + 78} y={y + h * 0.65} width={16} height={14} fill="#462b19" />
      <rect x={x + 81} y={y + h * 0.68} width={10} height={8} fill="#ffdd75" />
    </g>
  );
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
 * Crisp retro Bayer/checkerboard pixel-dither transition dissolving the sunny
 * alpine meadow seamlessly into the warm cream (#f5f1e6) section below — zero harsh line.
 */
function PixelDitherTransition() {
  const cols = 180;
  const rows = 5;
  const size = 8;
  const rects: { x: number; y: number; fill: string }[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Pseudo-random deterministic hash matching Bayer pixel scatter
      const h = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
      const rand = h - Math.floor(h);
      const checker = (r + c) % 2 === 0;
      let fill = '';
      if (r === 0) {
        fill = rand < 0.78 ? (rand < 0.4 ? '#5da639' : '#73bd48') : '#f5f1e6';
      } else if (r === 1) {
        fill = checker ? (rand < 0.72 ? '#6db544' : '#85cb52') : rand < 0.25 ? '#6db544' : '';
      } else if (r === 2) {
        fill = checker ? (rand < 0.55 ? '#6bb242' : '#7ec64e') : '';
      } else if (r === 3) {
        fill = checker && rand < 0.58 ? '#6eb446' : rand < 0.14 ? '#7fc453' : '';
      } else {
        fill = rand < 0.18 ? '#72b84a' : '';
      }
      if (fill) {
        rects.push({ x: c * size, y: r * size, fill });
      }
    }
  }

  return (
    <svg
      className="alpine-dither-edge pixelated"
      viewBox={`0 0 ${cols * size} ${rows * size}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {rects.map((rect, i) => (
        <rect key={i} x={rect.x} y={rect.y} width={size} height={size} fill={rect.fill} />
      ))}
    </svg>
  );
}

/**
 * Wide U-shaped pixel-art Swiss alpine valley hero backdrop with:
 * - High-detail Lauterbrunnen background
 * - Two larger cozy wooden alpine chalets with chimney smoke
 * - Rustic arched wooden footbridge over the winding river
 * - Real-time animated flowing waterfall, splash droplets & rising mist
 * - Crisp pixel-dithered meadow -> cream scroll transition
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
        {/* Larger cozy Swiss wooden chalets replacing tiny background ones */}
        <PixelChalet x={46} y={584} w={172} />
        <PixelChalet x={1156} y={584} w={168} flip />
        {/* Sturdy arched wooden footbridge spanning the foreground river */}
        <PixelBridge />
      </svg>
      <PixelDitherTransition />
    </>
  );
}

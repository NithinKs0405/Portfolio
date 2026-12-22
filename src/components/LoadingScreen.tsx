import { useEffect, useState } from 'react';

const STATUS_STEPS = [
  'LOADING ALPINE VALLEY...',
  'STARTING WATERFALL FX...',
  'WAKING NITHIN...',
  'READY!',
];

interface LoadingScreenProps {
  onDone?: () => void;
}

/**
 * Retro pixel-art alpine loading screen that waits for hero artwork & fonts
 * (with a crisp ~1.1s minimum showcase and 2.8s safety cap), then fades out smoothly.
 */
export function LoadingScreen({ onDone }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minDuration = prefersReducedMotion ? 150 : 1150;
    const maxDuration = 2800;
    const startTime = performance.now();

    let assetsReady = false;
    let rafId = 0;
    let exitTimer: number | null = null;
    let hideTimer: number | null = null;

    // Preload hero valley artwork & web fonts in parallel
    const imgPromise = new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = '/hero-valley.jpg';
    });

    const fontsPromise =
      'fonts' in document ? document.fonts.ready.then(() => undefined) : Promise.resolve();

    Promise.all([imgPromise, fontsPromise]).then(() => {
      assetsReady = true;
    });

    const safetyTimer = window.setTimeout(() => {
      assetsReady = true;
    }, maxDuration);

    const finish = () => {
      setProgress(100);
      exitTimer = window.setTimeout(() => {
        setLeaving(true);
        hideTimer = window.setTimeout(() => {
          setHidden(true);
          onDone?.();
        }, prefersReducedMotion ? 80 : 460);
      }, 180);
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const timeFrac = Math.min(1, elapsed / minDuration);
      // Ease smoothly up to ~90% until assets finish, then complete to 100%
      const eased = 1 - Math.pow(1 - timeFrac, 2.2);
      const target = assetsReady ? Math.min(100, Math.round(eased * 100)) : Math.min(88, Math.round(eased * 88));
      setProgress(target);

      if (assetsReady && elapsed >= minDuration) {
        finish();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
      if (exitTimer) window.clearTimeout(exitTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
    };
  }, [onDone]);

  if (hidden) return null;

  const totalBlocks = 14;
  const filledBlocks = Math.round((progress / 100) * totalBlocks);
  const statusIdx =
    progress >= 100 ? 3 : progress >= 68 ? 2 : progress >= 34 ? 1 : 0;

  return (
    <div
      className={`loader-screen ${leaving ? 'is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Nithin KS portfolio"
    >
      {/* Matching alpine sky clouds accent */}
      <div className="loader-cloud loader-cloud--left" aria-hidden="true" />
      <div className="loader-cloud loader-cloud--right" aria-hidden="true" />

      <div className="loader-window">
        <div className="os-titlebar">
          <span>BOOT.SYS · NITHIN.AI</span>
          <span>{progress}%</span>
        </div>

        <div className="loader-body">
          <div className="loader-brand-row">
            <span className="loader-badge">NK</span>
            <div>
              <div className="loader-title">NITHIN KS</div>
              <div className="loader-sub">AI &amp; DATA SCIENCE PORTFOLIO</div>
            </div>
          </div>

          <div className="loader-bar" aria-hidden="true">
            {Array.from({ length: totalBlocks }).map((_, i) => (
              <span
                key={i}
                className={`loader-block ${i < filledBlocks ? 'is-filled' : ''}`}
              />
            ))}
          </div>

          <div className="loader-status">
            <span>{STATUS_STEPS[statusIdx]}</span>
            <span className="loader-cursor">_</span>
          </div>
        </div>
      </div>

      <div className="loader-meadow" aria-hidden="true" />
    </div>
  );
}

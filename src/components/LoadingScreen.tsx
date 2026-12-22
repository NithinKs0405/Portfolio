import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onDone?: () => void;
}

/**
 * Minimalist cream-and-olive-green loading screen matching the reference:
 * centered "loading world" pixel text above a compact segmented progress bar.
 */
export function LoadingScreen({ onDone }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minDuration = prefersReducedMotion ? 120 : 1050;
    const maxDuration = 2600;
    const startTime = performance.now();

    let assetsReady = false;
    let rafId = 0;
    let exitTimer: number | null = null;
    let hideTimer: number | null = null;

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
        }, prefersReducedMotion ? 60 : 380);
      }, 140);
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const frac = Math.min(1, elapsed / minDuration);
      const eased = 1 - Math.pow(1 - frac, 2.0);
      const next = assetsReady ? Math.min(100, Math.round(eased * 100)) : Math.min(88, Math.round(eased * 88));
      setProgress(next);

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

  const totalBlocks = 10;
  const filledBlocks = Math.round((progress / 100) * totalBlocks);

  return (
    <div
      className={`loader-screen ${leaving ? 'is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading world"
    >
      <div className="loader-minimal">
        <div className="loader-label">loading world</div>
        <div className="loader-bar" aria-hidden="true">
          {Array.from({ length: totalBlocks }).map((_, i) => (
            <span
              key={i}
              className={`loader-block ${i < filledBlocks ? 'is-filled' : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * High-detail pixel-art Swiss alpine valley hero backdrop (Lauterbrunnen-inspired)
 * with subtle drifting cloud wisps and a soft waterfall mist shimmer.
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
      <div className="alpine-waterfall-mist" aria-hidden="true" />
      <div className="alpine-sky-vignette" aria-hidden="true" />
    </>
  );
}

/**
 * Layered pixel-art alpine valley SVG with snow-capped mountains, deep pine ridges,
 * rolling emerald meadow, drifting blocky clouds, and tiny pixel pine trees.
 */
export function AlpineBackdrop() {
  return (
    <>
      <div className="pixel-sun" aria-hidden="true" />

      <div className="alpine-clouds" aria-hidden="true">
        <svg
          className="pixel-cloud"
          width="136"
          height="54"
          viewBox="0 0 136 54"
          style={{ top: '14%', animationDuration: '46s', animationDelay: '-6s' }}
        >
          <rect x="28" y="8" width="60" height="18" fill="#ffffff" />
          <rect x="10" y="20" width="114" height="22" fill="#ffffff" />
          <rect x="10" y="36" width="114" height="8" fill="#d9efff" />
        </svg>

        <svg
          className="pixel-cloud"
          width="104"
          height="42"
          viewBox="0 0 104 42"
          style={{ top: '26%', animationDuration: '62s', animationDelay: '-28s' }}
        >
          <rect x="20" y="6" width="44" height="14" fill="#ffffff" />
          <rect x="6" y="16" width="90" height="18" fill="#ffffff" />
          <rect x="6" y="28" width="90" height="6" fill="#d9efff" />
        </svg>

        <svg
          className="pixel-cloud"
          width="160"
          height="58"
          viewBox="0 0 160 58"
          style={{ top: '9%', animationDuration: '74s', animationDelay: '-42s' }}
        >
          <rect x="44" y="6" width="66" height="18" fill="#ffffff" />
          <rect x="16" y="20" width="128" height="24" fill="#ffffff" />
          <rect x="16" y="38" width="128" height="8" fill="#d9efff" />
        </svg>
      </div>

      {/* Stepped pixel alpine mountain range */}
      <svg
        className="alpine-backdrop pixelated"
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        {/* Distant snow-capped peaks */}
        <path
          d="M0,490 L90,490 L90,440 L140,440 L140,390 L190,390 L190,340 L250,340 L250,300 L310,300 L310,350 L360,350 L360,400 L430,400 L430,440 L520,440 L520,390 L580,390 L580,330 L640,330 L640,260 L720,260 L720,220 L780,220 L780,270 L840,270 L840,330 L900,330 L900,390 L980,390 L980,340 L1050,340 L1050,290 L1130,290 L1130,250 L1210,250 L1210,300 L1280,300 L1280,360 L1350,360 L1350,410 L1440,410 L1440,720 L0,720 Z"
          fill="#6e8db0"
        />
        {/* Crisp pixel snow caps */}
        <path
          d="M190,340 L250,340 L250,300 L310,300 L310,350 L280,350 L280,370 L230,370 L230,355 L190,355 Z"
          fill="#f4faff"
        />
        <path
          d="M640,260 L720,260 L720,220 L780,220 L780,270 L810,270 L810,295 L750,295 L750,320 L690,320 L690,295 L640,295 Z"
          fill="#f4faff"
        />
        <path
          d="M1050,290 L1130,290 L1130,250 L1210,250 L1210,300 L1235,300 L1235,320 L1165,320 L1165,335 L1100,335 L1100,315 L1050,315 Z"
          fill="#f4faff"
        />

        {/* Mid alpine slate-pine ridge */}
        <path
          d="M0,515 L120,515 L120,475 L220,475 L220,435 L330,435 L330,470 L450,470 L450,510 L560,510 L560,460 L690,460 L690,505 L820,505 L820,450 L950,450 L950,415 L1080,415 L1080,460 L1200,460 L1200,495 L1330,495 L1330,465 L1440,465 L1440,720 L0,720 Z"
          fill="#356859"
        />

        {/* Rolling valley hills */}
        <path
          d="M0,585 L180,585 L180,555 L400,555 L400,575 L660,575 L660,545 L920,545 L920,565 L1180,565 L1180,540 L1440,540 L1440,720 L0,720 Z"
          fill="#438d53"
        />

        {/* Foreground meadow turf stripe */}
        <rect x="0" y="625" width="1440" height="95" fill="#59a85f" />
        <rect x="0" y="665" width="1440" height="55" fill="#46934c" />

        {/* Pixel pine trees framing valley edges */}
        {[58, 128, 224, 1220, 1304, 1378].map((x, idx) => {
          const base = idx % 2 === 0 ? 635 : 615;
          return (
            <g key={x}>
              <rect x={x + 12} y={base - 18} width="12" height="22" fill="#5c3b28" />
              <rect x={x - 10} y={base - 46} width="56" height="28" fill="#1e4d3b" />
              <rect x={x} y={base - 72} width="36" height="26" fill="#27634b" />
              <rect x={x + 8} y={base - 94} width="20" height="22" fill="#327c5e" />
            </g>
          );
        })}

        {/* Scattered meadow wildflowers */}
        {[180, 310, 490, 620, 790, 960, 1110].map((x, idx) => (
          <rect
            key={x}
            x={x}
            y={648 + (idx % 3) * 14}
            width="10"
            height="10"
            fill={idx % 2 === 0 ? '#ffe066' : '#fffdf7'}
          />
        ))}
      </svg>
    </>
  );
}

const FLOWERS = [
  { left: '5%', dur: '13s', delay: '0s', size: 18, sway: '30px', type: 'jasmine', opacity: 0.72 },
  { left: '14%', dur: '16s', delay: '2.5s', size: 14, sway: '-26px', type: 'petal', opacity: 0.65 },
  { left: '24%', dur: '14.5s', delay: '5s', size: 20, sway: '36px', type: 'marigold', opacity: 0.7 },
  { left: '36%', dur: '17s', delay: '1.2s', size: 15, sway: '-32px', type: 'jasmine', opacity: 0.68 },
  { left: '48%', dur: '13.5s', delay: '6.8s', size: 13, sway: '28px', type: 'petal', opacity: 0.62 },
  { left: '59%', dur: '16.5s', delay: '3.6s', size: 19, sway: '-30px', type: 'marigold', opacity: 0.68 },
  { left: '71%', dur: '14s', delay: '8.2s', size: 16, sway: '34px', type: 'jasmine', opacity: 0.7 },
  { left: '82%', dur: '18s', delay: '0.8s', size: 14, sway: '-24px', type: 'petal', opacity: 0.64 },
  { left: '91%', dur: '15s', delay: '4.4s', size: 18, sway: '26px', type: 'marigold', opacity: 0.68 },
  { left: '43%', dur: '19s', delay: '10.5s', size: 16, sway: '-28px', type: 'jasmine', opacity: 0.66 },
];

const BUTTERFLIES = [
  {
    flightClass: 'animate-butterfly-a',
    dur: '21s',
    delay: '0s',
    flap: '0.32s',
    wingPrimary: '#D9A441',
    wingSecondary: '#F8E3B4',
    accent: '#5C1620',
  },
  {
    flightClass: 'animate-butterfly-b',
    dur: '25s',
    delay: '6s',
    flap: '0.36s',
    wingPrimary: '#C87D55',
    wingSecondary: '#FDF1DE',
    accent: '#5C1620',
  },
  {
    flightClass: 'animate-butterfly-c',
    dur: '23s',
    delay: '12s',
    flap: '0.3s',
    wingPrimary: '#B68A3E',
    wingSecondary: '#FFF7E2',
    accent: '#7A2330',
  },
];

function FlowerSvg({ type }: { type: string }) {
  if (type === 'jasmine') {
    return (
      <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-sm" fill="none">
        <g fill="#FFFDF8" stroke="#D9B56F" strokeWidth="0.9">
          <ellipse cx="16" cy="7" rx="3.4" ry="6" />
          <ellipse cx="16" cy="25" rx="3.4" ry="6" />
          <ellipse cx="7" cy="16" rx="6" ry="3.4" />
          <ellipse cx="25" cy="16" rx="6" ry="3.4" />
          <ellipse cx="9.6" cy="9.6" rx="3.2" ry="5.5" transform="rotate(-45 9.6 9.6)" />
          <ellipse cx="22.4" cy="22.4" rx="3.2" ry="5.5" transform="rotate(-45 22.4 22.4)" />
        </g>
        <circle cx="16" cy="16" r="2.6" fill="#E6AE42" />
      </svg>
    );
  }

  if (type === 'marigold') {
    return (
      <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-sm" fill="none">
        <g fill="#E5A93B" fillOpacity="0.88" stroke="#B68A3E" strokeWidth="0.7">
          <circle cx="16" cy="9" r="5" />
          <circle cx="22.5" cy="13.5" r="5" />
          <circle cx="20" cy="21" r="5" />
          <circle cx="12" cy="21" r="5" />
          <circle cx="9.5" cy="13.5" r="5" />
        </g>
        <circle cx="16" cy="16" r="4" fill="#B8532A" fillOpacity="0.85" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
      <path
        d="M12 2C16.8 5.2 19 10.6 17.5 16.5C16.3 20.6 12 22 12 22C12 22 7.7 20.6 6.5 16.5C5 10.6 7.2 5.2 12 2Z"
        fill="#A33443"
        fillOpacity="0.65"
        stroke="#5C1620"
        strokeOpacity="0.35"
        strokeWidth="0.8"
      />
    </svg>
  );
}

function ButterflySvg({
  wingPrimary,
  wingSecondary,
  accent,
  flap,
}: {
  wingPrimary: string;
  wingSecondary: string;
  accent: string;
  flap: string;
}) {
  return (
    <svg
      viewBox="0 0 48 40"
      className="w-full h-full animate-wing drop-shadow-sm"
      style={{ '--flap': flap } as React.CSSProperties}
      fill="none"
    >
      {/* Left upper & lower wings */}
      <path
        d="M23 19C17 7 4 4 3 14C2 20 11 23 23 21Z"
        fill={wingPrimary}
        fillOpacity="0.82"
        stroke={accent}
        strokeWidth="0.8"
      />
      <path
        d="M23 21C14 22 7 28 10 34C13 38 20 33 23 24Z"
        fill={wingSecondary}
        fillOpacity="0.88"
        stroke={accent}
        strokeWidth="0.7"
      />
      {/* Right upper & lower wings */}
      <path
        d="M25 19C31 7 44 4 45 14C46 20 37 23 25 21Z"
        fill={wingPrimary}
        fillOpacity="0.82"
        stroke={accent}
        strokeWidth="0.8"
      />
      <path
        d="M25 21C34 22 41 28 38 34C35 38 28 33 25 24Z"
        fill={wingSecondary}
        fillOpacity="0.88"
        stroke={accent}
        strokeWidth="0.7"
      />
      {/* Wing spots */}
      <circle cx="11" cy="14" r="2" fill={wingSecondary} fillOpacity="0.8" />
      <circle cx="37" cy="14" r="2" fill={wingSecondary} fillOpacity="0.8" />
      {/* Body & antennae */}
      <rect x="23" y="13" width="2" height="15" rx="1" fill={accent} />
      <path d="M23.5 13C22 10 20 8 18 7.5" stroke={accent} strokeWidth="0.8" strokeLinecap="round" />
      <path d="M24.5 13C26 10 28 8 30 7.5" stroke={accent} strokeWidth="0.8" strokeLinecap="round" />
    </svg>
  );
}

export function FloatingPetals() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-20"
      aria-hidden="true"
    >
      {FLOWERS.map((flower, idx) => (
        <span
          key={`flower-${idx}`}
          className="animate-flower absolute -top-8"
          style={
            {
              left: flower.left,
              width: `${flower.size}px`,
              height: `${flower.size}px`,
              '--dur': flower.dur,
              '--delay': flower.delay,
              '--sway': flower.sway,
              '--max-opacity': flower.opacity,
            } as React.CSSProperties
          }
        >
          <FlowerSvg type={flower.type} />
        </span>
      ))}

      {BUTTERFLIES.map((b, idx) => (
        <span
          key={`butterfly-${idx}`}
          className={`${b.flightClass} absolute top-0 left-0 w-9 h-8 sm:w-11 sm:h-9 opacity-0`}
          style={
            {
              '--flight-dur': b.dur,
              '--flight-delay': b.delay,
            } as React.CSSProperties
          }
        >
          <ButterflySvg
            wingPrimary={b.wingPrimary}
            wingSecondary={b.wingSecondary}
            accent={b.accent}
            flap={b.flap}
          />
        </span>
      ))}
    </div>
  );
}

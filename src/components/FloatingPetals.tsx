import { useEffect, useRef, useState } from 'react';

/* Full bouquet of flowers & leaves drifting slowly behind the cards */
const FLOWERS = [
  { left: '5%', dur: '24s', delay: '0s', size: 17, sway: '26px', type: 'jasmine', opacity: 0.6 },
  { left: '14%', dur: '28s', delay: '3.5s', size: 14, sway: '-22px', type: 'petal', opacity: 0.55 },
  { left: '24%', dur: '26s', delay: '7s', size: 18, sway: '30px', type: 'marigold', opacity: 0.58 },
  { left: '36%', dur: '30s', delay: '1.8s', size: 15, sway: '-26px', type: 'leaf', opacity: 0.52 },
  { left: '48%', dur: '25s', delay: '9.5s', size: 13, sway: '24px', type: 'petal', opacity: 0.54 },
  { left: '59%', dur: '29s', delay: '5.2s', size: 18, sway: '-28px', type: 'marigold', opacity: 0.56 },
  { left: '71%', dur: '26s', delay: '12s', size: 16, sway: '28px', type: 'jasmine', opacity: 0.58 },
  { left: '82%', dur: '31s', delay: '1.2s', size: 14, sway: '-20px', type: 'leaf', opacity: 0.52 },
  { left: '91%', dur: '27s', delay: '6.4s', size: 17, sway: '22px', type: 'jasmine', opacity: 0.56 },
  { left: '43%', dur: '32s', delay: '14.5s', size: 15, sway: '-24px', type: 'petal', opacity: 0.5 },
];

interface HeartBurst {
  id: number;
  x: number;
  y: number;
}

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
        <circle cx="16" cy="16" r="2.5" fill="#E6AE42" />
      </svg>
    );
  }

  if (type === 'marigold') {
    return (
      <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-sm" fill="none">
        <g fill="#E5A93B" fillOpacity="0.85" stroke="#B68A3E" strokeWidth="0.7">
          <circle cx="16" cy="9" r="4.8" />
          <circle cx="22.5" cy="13.5" r="4.8" />
          <circle cx="20" cy="21" r="4.8" />
          <circle cx="12" cy="21" r="4.8" />
          <circle cx="9.5" cy="13.5" r="4.8" />
        </g>
        <circle cx="16" cy="16" r="3.8" fill="#B8532A" fillOpacity="0.82" />
      </svg>
    );
  }

  if (type === 'leaf') {
    return (
      <svg viewBox="0 0 28 28" className="w-full h-full" fill="none">
        <path
          d="M14 3C20 7 22 14 19 21C17 24 14 25 14 25C14 25 11 24 9 21C6 14 8 7 14 3Z"
          fill="#5C7C54"
          fillOpacity="0.58"
          stroke="#3E5838"
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />
        <path d="M14 6V23" stroke="#D9E4D2" strokeOpacity="0.6" strokeWidth="0.8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
      <path
        d="M12 2C16.8 5.2 19 10.6 17.5 16.5C16.3 20.6 12 22 12 22C12 22 7.7 20.6 6.5 16.5C5 10.6 7.2 5.2 12 2Z"
        fill="#A33443"
        fillOpacity="0.62"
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
      <path
        d="M23 19C17 7 4 4 3 14C2 20 11 23 23 21Z"
        fill={wingPrimary}
        fillOpacity="0.86"
        stroke={accent}
        strokeWidth="0.8"
      />
      <path
        d="M23 21C14 22 7 28 10 34C13 38 20 33 23 24Z"
        fill={wingSecondary}
        fillOpacity="0.92"
        stroke={accent}
        strokeWidth="0.7"
      />
      <path
        d="M25 19C31 7 44 4 45 14C46 20 37 23 25 21Z"
        fill={wingPrimary}
        fillOpacity="0.86"
        stroke={accent}
        strokeWidth="0.8"
      />
      <path
        d="M25 21C34 22 41 28 38 34C35 38 28 33 25 24Z"
        fill={wingSecondary}
        fillOpacity="0.92"
        stroke={accent}
        strokeWidth="0.7"
      />
      <rect x="23" y="13" width="2" height="15" rx="1" fill={accent} />
      <path d="M23.5 13C22 10 20 8 18 7.5" stroke={accent} strokeWidth="0.8" strokeLinecap="round" />
      <path d="M24.5 13C26 10 28 8 30 7.5" stroke={accent} strokeWidth="0.8" strokeLinecap="round" />
    </svg>
  );
}

export function FloatingPetals() {
  const b1Ref = useRef<HTMLDivElement | null>(null);
  const b2Ref = useRef<HTMLDivElement | null>(null);
  const [heart, setHeart] = useState<HeartBurst | null>(null);
  const [butterfliesVisible, setButterfliesVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();

    const vw = () => window.innerWidth;
    const vh = () => window.innerHeight;

    const pickRoamTarget = (side: 'left' | 'right') => {
      const w = vw();
      const h = vh();
      const x =
        side === 'left'
          ? w * (0.06 + Math.random() * 0.28)
          : w * (0.66 + Math.random() * 0.28);
      const y = h * (0.08 + Math.random() * 0.34);
      return { x, y };
    };

    const pickMeetSpot = () => {
      const w = vw();
      const h = vh();
      return {
        x: w * (0.28 + Math.random() * 0.44),
        y: h * (0.1 + Math.random() * 0.16),
      };
    };

    const b1 = {
      x: vw() * 0.12,
      y: vh() * 0.22,
      angle: 0,
      target: pickRoamTarget('left'),
    };
    const b2 = {
      x: vw() * 0.86,
      y: vh() * 0.26,
      angle: 0,
      target: pickRoamTarget('right'),
    };

    let mode: 'roaming' | 'converging' | 'merged' = 'roaming';
    let modeStart = performance.now();
    let heartId = 0;
    let meetSpot = pickMeetSpot();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsedInMode = (now - modeStart) / 1000;

      if (mode === 'roaming' && elapsedInMode > 7.5) {
        mode = 'converging';
        modeStart = now;
        meetSpot = pickMeetSpot();
        b1.target = { x: meetSpot.x - 10, y: meetSpot.y };
        b2.target = { x: meetSpot.x + 10, y: meetSpot.y };
      } else if (mode === 'converging') {
        const d1 = Math.hypot(b1.target.x - b1.x, b1.target.y - b1.y);
        const d2 = Math.hypot(b2.target.x - b2.x, b2.target.y - b2.y);
        if ((d1 < 10 && d2 < 10) || elapsedInMode > 9) {
          mode = 'merged';
          modeStart = now;
          setButterfliesVisible(false);
          heartId += 1;
          setHeart({
            id: heartId,
            x: (b1.x + b2.x) / 2,
            y: (b1.y + b2.y) / 2,
          });
        }
      } else if (mode === 'merged' && elapsedInMode > 2.4) {
        // Re-enter gently from opposite sides after the heart finishes blooming
        mode = 'roaming';
        modeStart = now;
        b1.x = vw() * 0.06;
        b1.y = vh() * (0.14 + Math.random() * 0.22);
        b2.x = vw() * 0.94;
        b2.y = vh() * (0.14 + Math.random() * 0.22);
        b1.target = pickRoamTarget('left');
        b2.target = pickRoamTarget('right');
        setButterfliesVisible(true);
      }

      const updateButterfly = (
        b: typeof b1,
        side: 'left' | 'right',
        speed: number,
        wobblePhase: number
      ) => {
        if (mode === 'merged') return;
        const dx = b.target.x - b.x;
        const dy = b.target.y - b.y;
        const dist = Math.hypot(dx, dy);

        if (mode === 'roaming' && dist < 24) {
          b.target = pickRoamTarget(side);
        }

        if (dist > 1) {
          const stepDist = Math.min(dist, speed * dt);
          const wobble = Math.sin(now * 0.0035 + wobblePhase) * 12 * dt;
          b.x += (dx / dist) * stepDist;
          b.y += (dy / dist) * stepDist + wobble;
          const desiredAngle = Math.max(-20, Math.min(20, (dx / dist) * 16));
          b.angle += (desiredAngle - b.angle) * 0.06;
        }
      };

      // Calm, slow flight speed
      updateButterfly(b1, 'left', mode === 'converging' ? 50 : 38, 0);
      updateButterfly(b2, 'right', mode === 'converging' ? 50 : 36, 2.1);

      if (b1Ref.current) {
        b1Ref.current.style.transform = `translate3d(${b1.x}px, ${b1.y}px, 0) translate(-50%, -50%) rotate(${b1.angle.toFixed(1)}deg)`;
      }
      if (b2Ref.current) {
        b2Ref.current.style.transform = `translate3d(${b2.x}px, ${b2.y}px, 0) translate(-50%, -50%) rotate(${b2.angle.toFixed(1)}deg)`;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <>
      {/* Slow falling flowers & leaves behind the main content */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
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
      </div>

      {/* 2 Butterflies roaming slowly; disappear into a heart when they meet */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden z-20"
        aria-hidden="true"
      >
        <div
          ref={b1Ref}
          className={`absolute top-0 left-0 w-8 h-7 sm:w-9 sm:h-8 will-change-transform transition-opacity duration-300 ${
            butterfliesVisible ? 'opacity-85' : 'opacity-0 scale-50'
          }`}
        >
          <ButterflySvg
            wingPrimary="#D9A441"
            wingSecondary="#F9E7BE"
            accent="#5C1620"
            flap="0.46s"
          />
        </div>

        <div
          ref={b2Ref}
          className={`absolute top-0 left-0 w-8 h-7 sm:w-9 sm:h-8 will-change-transform transition-opacity duration-300 ${
            butterfliesVisible ? 'opacity-85' : 'opacity-0 scale-50'
          }`}
        >
          <ButterflySvg
            wingPrimary="#B24A56"
            wingSecondary="#FCE9DF"
            accent="#5C1620"
            flap="0.5s"
          />
        </div>

        {heart && (
          <div
            key={heart.id}
            onAnimationEnd={() => setHeart(null)}
            className="animate-heart-bloom absolute text-2xl sm:text-3xl select-none drop-shadow-sm"
            style={{ left: `${heart.x}px`, top: `${heart.y}px` }}
          >
            ❤️
          </div>
        )}
      </div>
    </>
  );
}

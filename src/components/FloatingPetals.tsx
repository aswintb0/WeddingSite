const PETALS = [
  { left: '8%', dur: '15s', delay: '0s', size: 10 },
  { left: '22%', dur: '18s', delay: '3s', size: 8 },
  { left: '41%', dur: '14s', delay: '6s', size: 11 },
  { left: '63%', dur: '19s', delay: '1.5s', size: 9 },
  { left: '79%', dur: '16s', delay: '4.5s', size: 10 },
  { left: '92%', dur: '17s', delay: '7.5s', size: 8 },
];

export function FloatingPetals() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {PETALS.map((petal, idx) => (
        <span
          key={idx}
          className="animate-petal absolute -top-6 rounded-full bg-[#D9B56F]/30 blur-[0.3px]"
          style={
            {
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size * 0.65}px`,
              '--dur': petal.dur,
              '--delay': petal.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

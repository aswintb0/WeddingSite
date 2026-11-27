export function NilavilakkuMotif({ className = 'w-10 h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Warm glow behind flame */}
      <circle cx="32" cy="18" r="14" fill="url(#lampGlow)" />
      {/* Sacred flame */}
      <path
        className="animate-flame"
        d="M32 6C32 6 38.5 14 38.5 19.5C38.5 23.1 35.6 26 32 26C28.4 26 25.5 23.1 25.5 19.5C25.5 14 32 6 32 6Z"
        fill="url(#flameGrad)"
      />
      <path
        className="animate-flame"
        d="M32 13C32 13 35 17.2 35 20.2C35 21.9 33.7 23.2 32 23.2C30.3 23.2 29 21.9 29 20.2C29 17.2 32 13 32 13Z"
        fill="#FFF6D6"
      />
      {/* Top finial */}
      <path d="M32 25V31" stroke="#B68A3E" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="32" cy="32" r="2.5" fill="#C89D54" />
      {/* Oil bowl (Thattu) */}
      <path
        d="M14 37C14 37 20 44 32 44C44 44 50 37 50 37C46 35 39 34.5 32 34.5C25 34.5 18 35 14 37Z"
        fill="url(#brassGrad)"
        stroke="#8C6223"
        strokeWidth="1.2"
      />
      {/* Stem */}
      <path
        d="M30 44H34L35.5 69H28.5L30 44Z"
        fill="url(#brassGrad)"
        stroke="#8C6223"
        strokeWidth="1.2"
      />
      <ellipse cx="32" cy="54" rx="4.5" ry="1.8" fill="#D9B56F" stroke="#8C6223" strokeWidth="1" />
      <ellipse cx="32" cy="63" rx="4" ry="1.6" fill="#D9B56F" stroke="#8C6223" strokeWidth="1" />
      {/* Pedestal Base */}
      <path
        d="M21 75C21 71.5 25.5 69 32 69C38.5 69 43 71.5 43 75H21Z"
        fill="url(#brassGrad)"
        stroke="#8C6223"
        strokeWidth="1.2"
      />
      <rect x="17" y="75" width="30" height="3.5" rx="1.75" fill="#B68A3E" />
      <defs>
        <radialGradient id="lampGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 18) rotate(90) scale(14)">
          <stop stopColor="#F5B841" stopOpacity="0.48" />
          <stop offset="1" stopColor="#F5B841" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="flameGrad" x1="32" y1="6" x2="32" y2="26" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFE28A" />
          <stop offset="0.55" stopColor="#F59E0B" />
          <stop offset="1" stopColor="#D9480F" />
        </linearGradient>
        <linearGradient id="brassGrad" x1="14" y1="35" x2="50" y2="75" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E6C782" />
          <stop offset="0.5" stopColor="#B68A3E" />
          <stop offset="1" stopColor="#8C6223" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function OrnateDivider({ label }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 my-6" aria-hidden={!label}>
      <span className="h-px flex-1 max-w-[96px] bg-gradient-to-r from-transparent to-[#B68A3E]/60" />
      {label ? (
        <span className="text-[11px] uppercase tracking-[0.24em] text-[#8C6223] font-medium px-1">
          {label}
        </span>
      ) : (
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#B68A3E]" fill="currentColor">
          <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
        </svg>
      )}
      <span className="h-px flex-1 max-w-[96px] bg-gradient-to-l from-transparent to-[#B68A3E]/60" />
    </div>
  );
}

export function FloralCorner({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 74C6 40 24 14 74 6"
        stroke="#B68A3E"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M16 48C22 42 29 41 34 45C29 50 22 52 16 48Z"
        fill="#B68A3E"
        fillOpacity="0.22"
        stroke="#B68A3E"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <path
        d="M36 26C40 19 47 16 53 19C49 25 43 28 36 26Z"
        fill="#5C1620"
        fillOpacity="0.14"
        stroke="#B68A3E"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <circle cx="23" cy="24" r="3" fill="#C89D54" fillOpacity="0.55" />
      <circle cx="14" cy="60" r="2.2" fill="#5C1620" fillOpacity="0.35" />
    </svg>
  );
}

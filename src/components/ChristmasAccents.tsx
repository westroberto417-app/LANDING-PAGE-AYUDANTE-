export function BethlehemStarIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 1.5L14.1 9.1L21.5 11.2L14.1 13.3L12 22.5L9.9 13.3L2.5 11.2L9.9 9.1L12 1.5Z"
        fill="currentColor"
      />
      <path
        d="M12 5.2L13.2 9.8L17.8 11.2L13.2 12.6L12 17.8L10.8 12.6L6.2 11.2L10.8 9.8L12 5.2Z"
        fill="#FFFDF8"
        fillOpacity="0.35"
      />
    </svg>
  );
}

export function ChristmasBranchCorner({
  position = 'top-right',
  tone = 'gold',
}: {
  position?: 'top-right' | 'top-left';
  tone?: 'gold' | 'pine';
}) {
  const isLeft = position === 'top-left';
  const branchColor = tone === 'gold' ? '#FDE68A' : '#1E6B43';
  const needleColor = tone === 'gold' ? '#F59E0B' : '#166534';
  const berryColor = tone === 'gold' ? '#FCA5A5' : '#991B1B';

  return (
    <svg
      viewBox="0 0 120 84"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 h-16 w-24 select-none sm:h-20 sm:w-28 ${
        isLeft ? 'left-0 -scale-x-100' : 'right-0'
      }`}
    >
      {/* Pine bough sweep */}
      <path
        d="M118 8C92 12 68 24 44 46"
        stroke={branchColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      {/* Delicate pine needles */}
      <path
        d="M110 10L104 22M102 13L93 26M92 17L82 32M82 22L71 38M72 28L61 44M61 35L52 50M106 9L96 4M94 14L83 8M82 20L71 14M70 27L59 22M58 36L46 31"
        stroke={needleColor}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
      {/* Holly berries cluster */}
      <circle cx="96" cy="18" r="3.4" fill={berryColor} fillOpacity="0.9" />
      <circle cx="103" cy="23" r="2.8" fill={berryColor} fillOpacity="0.85" />
      <circle cx="91" cy="25" r="2.6" fill={berryColor} fillOpacity="0.8" />
      {/* Small Star of Bethlehem */}
      <path
        d="M42 18L43.5 23.2L48.5 24.7L43.5 26.2L42 32.5L40.5 26.2L35.5 24.7L40.5 23.2L42 18Z"
        fill={tone === 'gold' ? '#FDE68A' : '#B45309'}
        fillOpacity="0.85"
      />
    </svg>
  );
}

export function ChristmasPineDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-[#FDE68A]/45" />
      <BethlehemStarIcon className="h-4 w-4 text-[#FDE68A]" />
      <span className="h-px w-12 bg-[#FDE68A]/45" />
    </div>
  );
}

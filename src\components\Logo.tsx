import { useId } from "react";

const BUBBLES: [number, number, number][] = [
  [31.6, 8, 5.5],
  [43, 4.8, 3.9],
  [18.7, 17.7, 7],
  [34.8, 21, 3.2],
  [9, 29, 2.6],
  [33, 32, 2],
  [5.8, 46.8, 5],
  [10.6, 61, 2],
  [15.5, 71, 4],
  [31.6, 66, 2],
  [39.7, 58.5, 3],
  [30, 84, 7],
  [44.5, 84, 2],
  [46, 94, 4],
];

/** Vector recreation of the Vernadsky University emblem */
export function LogoMark({ className = "h-10 w-10", animated = false }: { className?: string; animated?: boolean }) {
  const uid = useId().replace(/:/g, "");
  const grad = `g-${uid}`;
  const clip = `c-${uid}`;
  return (
    <svg viewBox="-2 -2 104 104" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={grad} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#117a3a" />
          <stop offset="0.5" stopColor="#8cc63f" />
          <stop offset="1" stopColor="#d4e24a" />
        </linearGradient>
        <clipPath id={clip}>
          <path
            clipRule="evenodd"
            fillRule="evenodd"
            d="M50 2a48 48 0 1 1 0 96a48 48 0 1 1 0-96Z M41 10a39 39 0 1 0 0 78a39 39 0 1 0 0-78Z"
          />
        </clipPath>
      </defs>
      <g fill="#117a3a" className={animated ? "spin-slow origin-center [transform-box:fill-box]" : ""}>
        {BUBBLES.map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      <g clipPath={`url(#${clip})`}>
        {Array.from({ length: 26 }).map((_, i) => (
          <line key={i} x1={30 + i * 4.4} y1={-4} x2={i * 4.4} y2={108} stroke="#117a3a" strokeWidth="2.4" />
        ))}
      </g>
      <path
        d="M6 58 C12 40, 26 38, 34 50 S 50 62, 58 48 S 72 32, 84 34"
        fill="none"
        stroke={`url(#${grad})`}
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle cx="84" cy="34" r="12" fill="#d4e24a" />
    </svg>
  );
}

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" />
      {!compact && (
        <span
          className={`font-display text-[11px] leading-[1.15] font-bold tracking-[0.04em] uppercase sm:text-[13px] ${
            light ? "text-white" : "text-forest-600"
          }`}
        >
          Медиацентр
          <br />
          Вернадского
        </span>
      )}
    </span>
  );
}

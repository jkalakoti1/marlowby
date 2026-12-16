/** Hand-drawn accents: they draw themselves in via stroke-dashoffset (see .doodle-draw in CSS). */

export function Squiggle({ className = "", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg className={`doodle squiggle ${className}`} viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
      <path
        className="doodle-draw"
        pathLength={1}
        d="M4 16c30-8 52-10 76-4s44 8 70 0 52-12 80-6 42 8 66 0"
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CurlyArrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`doodle curly-arrow ${className}`} viewBox="0 0 120 90" aria-hidden="true">
      <path
        className="doodle-draw"
        pathLength={1}
        d="M8 10c30-4 56 4 58 22 2 16-20 18-18 4 2-14 30-12 40 6 6 12 6 26 0 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="doodle-draw doodle-late"
        pathLength={1}
        d="M78 70l10 14 10-12"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Sparkle({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={`doodle sparkle ${className}`} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1c1 6 4 10 11 11-7 1-10 5-11 11-1-6-4-10-11-11 7-1 10-5 11-11Z" fill="currentColor" />
    </svg>
  );
}

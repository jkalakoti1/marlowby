/**
 * "Nimbus", Marlowby's cloud pilot: a puffy cloud in a leather flying cap and a red scarf.
 * Decorative only. Motion (bobbing, blinking, waving, scarf flutter) lives in CSS and stops
 * under prefers-reduced-motion.
 */

export type MascotMood = "fly" | "happy" | "lost";

const INK = "#1C2F4D";

export function Mascot({
  mood = "fly",
  className = "",
  style,
}: {
  mood?: MascotMood;
  className?: string;
  style?: React.CSSProperties;
}) {
  // Union outline trick: draw every puff with a thick ink stroke, then the same puffs filled
  // white on top. Only the outer edge of the stroke survives, so the cloud reads as one shape.
  const puffs = (
    <>
      <circle cx="62" cy="104" r="28" />
      <circle cx="94" cy="76" r="38" />
      <circle cx="134" cy="80" r="30" />
      <circle cx="160" cy="106" r="24" />
      <rect x="40" y="98" width="142" height="40" rx="20" />
    </>
  );

  return (
    <svg
      className={`mascot mascot-${mood} ${className}`}
      style={style}
      viewBox="0 0 220 170"
      aria-hidden="true"
      focusable="false"
    >
      <g className="mascot-body">
        {/* Speed lines */}
        {mood === "fly" && (
          <g className="mascot-speed" stroke={INK} strokeWidth="3" strokeLinecap="round" opacity=".28">
            <path d="M6 92h20" />
            <path d="M2 110h26" />
            <path d="M10 128h16" />
          </g>
        )}

        {/* Scarf tail, behind the body */}
        <g className="mascot-scarf">
          <path
            d="M70 128c-16-2-30 6-46 2 6 8 4 14-4 20 18 2 32-6 50-12Z"
            fill="#EE6A5A"
            stroke={INK}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M40 134c-6 4-10 8-14 14" stroke="#C94B3C" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>

        <g stroke={INK} strokeWidth="6" fill={INK}>
          {puffs}
        </g>
        <g fill="#fff">{puffs}</g>
        {/* Soft blue belly shading */}
        <path d="M48 124c30 10 100 10 128 0v4a18 18 0 0 1-18 10H66a18 18 0 0 1-18-14Z" fill="#E4EFFF" />

        {/* Scarf knot at the front */}
        <path
          d="M64 122c18 8 40 10 60 6l2 10c-22 4-46 2-64-6Z"
          fill="#EE6A5A"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <circle cx="72" cy="130" r="5" fill="#C94B3C" stroke={INK} strokeWidth="2.2" />

        {/* Waving mitten, in front of the body's right edge */}
        <g className="mascot-arm">
          <path
            d="M168 104c4-12 10-22 18-24 6-1 9 4 7 10-2 8-10 16-18 20Z"
            fill="#fff"
            stroke={INK}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M185 84c2-3 6-4 7-1" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>

        {/* Leather flying cap */}
        <path
          d="M60 66c2-26 26-40 48-36 16 3 26 14 28 30-24-6-52-5-76 6Z"
          fill="#B9774B"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path d="M74 48c10-8 24-11 36-8" stroke="#D99B6C" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M60 66c-4 8-4 16 0 22l8-3c-2-6-2-12 0-17Z" fill="#9C5F38" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

        {/* Goggles pushed up on the cap */}
        <path d="M66 60c16-6 46-8 66-2" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
        <g stroke={INK} strokeWidth="2.6">
          <circle cx="88" cy="56" r="10" fill="#BFE0FF" />
          <circle cx="112" cy="55" r="10" fill="#BFE0FF" />
        </g>
        <path d="M84 52a5 5 0 0 1 5-3M108 51a5 5 0 0 1 5-3" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />

        {/* Face */}
        <g className="mascot-face">
          {mood === "lost" ? (
            <>
              <g className="mascot-eyes" fill={INK}>
                <circle cx="88" cy="96" r="4.5" />
                <circle cx="118" cy="96" r="4.5" />
              </g>
              <path d="M86 86l8-3M116 83l8 3" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
              <path d="M96 112c4-3 10-3 14 0" stroke={INK} strokeWidth="2.6" fill="none" strokeLinecap="round" />
            </>
          ) : mood === "happy" ? (
            <>
              <path d="M82 98c3-6 10-6 13 0M112 98c3-6 10-6 13 0" stroke={INK} strokeWidth="2.8" fill="none" strokeLinecap="round" />
              <path d="M94 108c4 8 16 8 20 0Z" fill={INK} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M98 112c3 2 8 2 11 0" stroke="#EE6A5A" strokeWidth="2.6" strokeLinecap="round" />
            </>
          ) : (
            <>
              <g className="mascot-eyes" fill={INK}>
                <ellipse cx="88" cy="97" rx="4.6" ry="6" />
                <ellipse cx="118" cy="97" rx="4.6" ry="6" />
                <circle cx="89.6" cy="94.6" r="1.6" fill="#fff" />
                <circle cx="119.6" cy="94.6" r="1.6" fill="#fff" />
              </g>
              <path d="M96 108c4 5 10 5 14 0" stroke={INK} strokeWidth="2.8" fill="none" strokeLinecap="round" />
            </>
          )}
          <circle cx="76" cy="108" r="6" fill="#FFB3C1" opacity=".75" />
          <circle cx="130" cy="108" r="6" fill="#FFB3C1" opacity=".75" />
        </g>

        {mood === "lost" && (
          <text x="150" y="44" className="mascot-q" fill={INK}>
            ?
          </text>
        )}
      </g>
    </svg>
  );
}

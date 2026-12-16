/** Small spot illustrations: one per "How it works" step, and the goods that fly out of the box. */

const INK = "#1C2F4D";
const ink = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const thin = { ...ink, strokeWidth: 1.6 } as const;

function Scout() {
  return (
    <>
      <path d="M20 30L60 20V90L20 100Z" fill="#FFF7EC" {...ink} />
      <path d="M60 20L100 30V100L60 90Z" fill="#FCE6CF" {...ink} />
      <path d="M100 30L140 20V90L100 100Z" fill="#FFF7EC" {...ink} />
      <path d="M28 46q10-8 22-2 6 10-4 16-14 2-18-14ZM106 60q12-6 24 0 2 12-10 14-12-2-14-14Z" fill="#CDEBD8" />
      <path className="vg-route" d="M34 84Q58 40 86 66T124 42" stroke="#EE6A5A" strokeWidth="2.4" strokeDasharray="3 5" fill="none" strokeLinecap="round" />
      <g className="vg-pin">
        <path d="M124 46c-6-7-8-10-8-14a8 8 0 0 1 16 0c0 4-2 7-8 14Z" fill="#EE6A5A" {...ink} />
        <circle cx="124" cy="32" r="3" fill="#fff" />
      </g>
      <circle cx="40" cy="86" r="3.4" fill={INK} />
      <g className="vg-glass">
        <path d="M128 92l12 12" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <circle cx="118" cy="82" r="13" fill="#DDEFFF" fillOpacity=".75" {...ink} />
        <path d="M111 77a8 8 0 0 1 6-4" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </g>
    </>
  );
}

function Partner() {
  return (
    <>
      <path d="M50 58Q80 14 110 58" stroke={INK} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M50 58Q80 14 110 58" stroke="#C99A6B" strokeWidth="3.6" fill="none" strokeLinecap="round" />
      <ellipse cx="104" cy="54" rx="13" ry="8" transform="rotate(-24 104 54)" fill="#8E62D9" {...ink} />
      <path d="M112 46l6-6" {...ink} stroke="#3FA672" strokeWidth="3" />
      <circle cx="62" cy="55" r="11" fill="#EE6A5A" {...ink} />
      <path d="M58 45l4 3 4-3" stroke="#3FA672" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <ellipse cx="83" cy="52" rx="10" ry="12" fill="#FFD84A" {...ink} />
      <path d="M70 46q-10-12 2-20 4 10-2 20Z" fill="#3FA672" {...thin} />
      <path d="M38 60H122L114 98Q80 106 46 98Z" fill="#E2B979" {...ink} />
      <path d="M44 72H118M46 84H116" stroke="#C79A55" strokeWidth="2" />
      <path d="M60 60l-3 40M80 60v42M100 60l3 40" stroke="#C79A55" strokeWidth="2" />
      <path d="M38 60H122" {...ink} />
      <g className="vg-tag">
        <path d="M122 66l14 4" {...thin} />
        <rect x="128" y="68" width="22" height="16" rx="4" transform="rotate(14 139 76)" fill="#fff" {...thin} />
        <path d="M136 75c0-3 4-3 4 0 0-3 4-3 4 0 0 3-4 5-4 6-0-1-4-3-4-6Z" transform="rotate(14 140 77)" fill="#EE6A5A" />
      </g>
    </>
  );
}

function Fly() {
  return (
    <>
      <g fill="#fff" stroke="#D6E7FF" strokeWidth="2">
        <path d="M14 96a12 12 0 0 1 18-12 14 14 0 0 1 26 4 10 10 0 0 1 4 18H18a8 8 0 0 1-4-10Z" />
        <path d="M100 100a10 10 0 0 1 14-8 12 12 0 0 1 22 4 8 8 0 0 1 2 14h-34a7 7 0 0 1-4-10Z" />
      </g>
      <g className="vg-plane">
        <path d="M30 56h-12M24 66h-16M30 76h-10" stroke={INK} strokeWidth="2.4" strokeLinecap="round" opacity=".3" />
        <path d="M40 40L32 22H44L58 44Z" fill="#4C8DFF" {...ink} />
        <path d="M36 58Q36 44 56 44H118Q136 44 144 56Q136 70 118 70H56Q36 70 36 58Z" fill="#fff" {...ink} />
        <path d="M128 48q10 2 14 8h-12Z" fill="#BFE0FF" {...thin} />
        {[64, 78, 92, 106].map((x) => (
          <circle key={x} cx={x} cy="55" r="3.6" fill="#BFE0FF" {...thin} />
        ))}
        <path d="M78 62L100 86H112L98 62Z" fill="#4C8DFF" {...ink} />
        <path d="M44 62h20" stroke="#EE6A5A" strokeWidth="3" strokeLinecap="round" />
      </g>
      <path className="vg-spark" d="M140 20c.6 4 2.4 6 6 6.6-3.6.6-5.4 2.6-6 6.4-.6-3.8-2.4-5.8-6-6.4 3.6-.6 5.4-2.6 6-6.6Z" fill="#F5B83D" />
    </>
  );
}

function Unbox() {
  return (
    <>
      <path d="M40 56L22 40 54 34 72 52ZM120 56L138 40 106 34 88 52Z" fill="#F3DDBF" {...ink} />
      <rect x="58" y="30" width="22" height="30" rx="4" transform="rotate(-12 69 45)" fill="#FFD8A8" {...ink} />
      <rect x="57" y="28" width="22" height="7" rx="2" transform="rotate(-12 68 31)" fill="#EE6A5A" {...thin} />
      <rect x="84" y="26" width="24" height="30" rx="3" transform="rotate(10 96 41)" fill="#fff" {...ink} />
      <path d="M88 36h14M88 42h10M88 48h12" transform="rotate(10 96 41)" stroke="#95A2B6" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M46 46q-6-14 6-20 2 12-6 20Z" fill="#3FA672" {...thin} />
      <path d="M40 54H120V100Q120 104 116 104H44Q40 104 40 100Z" fill="#E9C79E" {...ink} />
      <path d="M40 54H120" {...ink} />
      <rect x="62" y="72" width="36" height="14" rx="7" fill="#FFF7EC" {...thin} />
      <g className="vg-hearts" fill="#EE6A5A">
        <path className="vg-heart" d="M80 20c0-4 6-4 6 0 0-4 6-4 6 0 0 4-6 7-6 8 0-1-6-4-6-8Z" />
        <path className="vg-heart" d="M118 22c0-3 5-3 5 0 0-3 5-3 5 0 0 3-5 6-5 7 0-1-5-4-5-7Z" />
        <path className="vg-heart" d="M30 26c0-3 5-3 5 0 0-3 5-3 5 0 0 3-5 6-5 7 0-1-5-4-5-7Z" />
      </g>
    </>
  );
}

const stepArt = [Scout, Partner, Fly, Unbox];

export function StepArt({ index }: { index: number }) {
  const Art = stepArt[index] ?? Scout;
  return (
    <svg className={`vignette vignette-${index}`} viewBox="0 0 160 112" aria-hidden="true" focusable="false">
      <Art />
    </svg>
  );
}

/* --------------------------------------------------------------------------
   Goods
   -------------------------------------------------------------------------- */

export type GoodKind = "coffee" | "jam" | "recipe" | "spice" | "grain";

function Coffee() {
  return (
    <>
      <path d="M18 18H46L50 58H14Z" fill="#C99A6B" {...ink} />
      <rect x="16" y="10" width="32" height="9" rx="2" fill="#A86F45" {...ink} />
      <path d="M22 14h20" stroke="#E2B979" strokeWidth="1.6" strokeDasharray="2 3" />
      <circle cx="32" cy="38" r="10" fill="#FFF7EC" {...thin} />
      <ellipse cx="32" cy="38" rx="4.4" ry="6" transform="rotate(25 32 38)" fill="#6B4029" />
      <path d="M30 33q4 5 0 10" transform="rotate(25 32 38)" stroke="#C99A6B" strokeWidth="1.4" fill="none" />
    </>
  );
}

function Jam() {
  return (
    <>
      <rect x="17" y="24" width="30" height="34" rx="7" fill="#FFE7C7" {...ink} />
      <path d="M19 38h26v12a6 6 0 0 1-6 6H25a6 6 0 0 1-6-6Z" fill="#F28C38" />
      <rect x="22" y="32" width="20" height="12" rx="3" fill="#fff" {...thin} />
      <path d="M26 38h12" stroke="#E9B42F" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 22Q32 12 50 22L47 28H17Z" fill="#EE6A5A" {...ink} />
      <path d="M22 16v10M30 14v12M38 14v12M44 17v9" stroke="#fff" strokeWidth="1.6" opacity=".7" />
      <path d="M17 28h30" stroke={INK} strokeWidth="2.6" />
      <path d="M21 28c-2 5 2 7 4 5" {...thin} fill="none" />
    </>
  );
}

function Recipe() {
  return (
    <g transform="rotate(-8 32 34)">
      <rect x="12" y="14" width="40" height="40" rx="5" fill="#fff" {...ink} />
      <path d="M12 24h40" stroke="#EE6A5A" strokeWidth="2" />
      <path d="M18 32h18M18 38h22M18 44h14" stroke="#95A2B6" strokeWidth="2" strokeLinecap="round" />
      <path d="M38 44h10a5 5 0 0 1-10 0Z" fill="#FFD84A" {...thin} />
      <path d="M41 40q2-3 0-5M45 40q2-3 0-5" stroke="#95A2B6" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Spice() {
  return (
    <>
      <path d="M16 20V52A16 5 0 0 0 48 52V20Z" fill="#EE7A4C" {...ink} />
      <ellipse cx="32" cy="20" rx="16" ry="5" fill="#F7A580" {...ink} />
      <ellipse cx="32" cy="19" rx="9" ry="2.4" fill="#C94B3C" />
      <path d="M16 30A16 5 0 0 0 48 30V44A16 5 0 0 1 16 44Z" fill="#fff" {...thin} />
      <path d="M26 40q4-6 12-4-6 4-12 4Z" fill="#E25C5C" {...thin} />
      <path d="M36 35l3-3" stroke="#3FA672" strokeWidth="2" strokeLinecap="round" />
    </>
  );
}

function Grain() {
  return (
    <>
      <path d="M32 28V6" stroke="#C9A24B" strokeWidth="2" strokeLinecap="round" />
      {[10, 15, 20].map((y) => (
        <g key={y} fill="#E9B42F" {...thin} strokeWidth="1.2">
          <ellipse cx="28.6" cy={y} rx="2.6" ry="4" transform={`rotate(-30 28.6 ${y})`} />
          <ellipse cx="35.4" cy={y} rx="2.6" ry="4" transform={`rotate(30 35.4 ${y})`} />
        </g>
      ))}
      <path d="M20 26Q14 42 18 58H46Q50 42 44 26Z" fill="#EADBB8" {...ink} />
      <path d="M20 26Q32 16 44 26Q32 32 20 26Z" fill="#DCC79A" {...ink} />
      <path d="M21 30h22" stroke="#A86F45" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M26 42h12M26 48h12" stroke="#C9A24B" strokeWidth="1.6" strokeLinecap="round" opacity=".8" />
    </>
  );
}

const goodArt: Record<GoodKind, () => React.ReactElement> = {
  coffee: Coffee,
  jam: Jam,
  recipe: Recipe,
  spice: Spice,
  grain: Grain,
};

export function GoodArt({ kind }: { kind: GoodKind }) {
  const Art = goodArt[kind];
  return (
    <svg className="good-art" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <Art />
    </svg>
  );
}

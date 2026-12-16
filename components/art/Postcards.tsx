/**
 * Illustrated postcard scenes, one per launch city. Flat shapes with an ink outline so they
 * read as drawings. Every scene uses a 320 x 200 canvas. Small loops (a torch, rain, a ferry,
 * music notes, waves, a lantern, bats, neon bulbs, a streetcar) are animated in CSS and stop under prefers-reduced-motion.
 */

import type { Destination } from "@/lib/data";

const INK = "#1C2F4D";
const ink = { stroke: INK, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const thin = { ...ink, strokeWidth: 1.5 } as const;

function Sky({ id, from, to }: { id: string; from: string; to: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`pc-sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#pc-sky-${id})`} />
    </>
  );
}

function Puff({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g className="pc-puff" transform={`translate(${x} ${y}) scale(${s})`} fill="#fff">
      <circle cx="0" cy="0" r="10" />
      <circle cx="13" cy="-6" r="13" />
      <circle cx="28" cy="0" r="10" />
      <rect x="-10" y="0" width="48" height="10" rx="5" />
    </g>
  );
}

function Palm({ x, y, h, lean, s = 1 }: { x: number; y: number; h: number; lean: number; s?: number }) {
  const tx = x + lean;
  const ty = y - h;
  const trunk = `M${x} ${y}Q${x + lean * 0.15} ${y - h * 0.6} ${tx} ${ty}`;
  const leaf = "M0 0Q16-14 42-4Q22-4 0 0Z";
  const right = [-58, -22, 14];
  const left = [58, 22, -14];
  return (
    <g>
      <path d={trunk} stroke={INK} strokeWidth={8 * s} fill="none" strokeLinecap="round" />
      <path d={trunk} stroke="#B07A4A" strokeWidth={4.6 * s} fill="none" strokeLinecap="round" />
      {right.map((a) => (
        <path key={`r${a}`} d={leaf} transform={`translate(${tx} ${ty}) rotate(${a}) scale(${s})`} fill="#3FA672" {...thin} />
      ))}
      {left.map((a) => (
        <path key={`l${a}`} d={leaf} transform={`translate(${tx} ${ty}) rotate(${a}) scale(${-s} ${s})`} fill="#4FB984" {...thin} />
      ))}
      <path d={leaf} transform={`translate(${tx} ${ty}) rotate(-92) scale(${s * 0.8})`} fill="#3FA672" {...thin} />
      <circle cx={tx - 3} cy={ty + 4} r={3.4 * s} fill="#8A5A3B" {...thin} />
      <circle cx={tx + 3} cy={ty + 5} r={3.4 * s} fill="#8A5A3B" {...thin} />
    </g>
  );
}



function NewYork() {
  const back = [
    [92, 100, 24],
    [118, 112, 22],
    [244, 104, 24],
    [270, 116, 22],
    [294, 94, 26],
  ];
  return (
    <>
      <Sky id="nyc" from="#DAF1EC" to="#F6FCFB" />
      <circle cx="270" cy="44" r="18" fill="#FFD9A0" />
      <Puff x={100} y={34} s={0.6} />
      {back.map(([x, y, w]) => (
        <g key={x}>
          <rect x={x} y={y} width={w} height={162 - y} fill="#CFE3EE" {...thin} />
          {Array.from({ length: Math.floor((150 - y) / 12) }, (_, k) => (
            <path key={k} d={`M${x + 5} ${y + 9 + k * 12}h${w - 10}`} stroke="#fff" strokeWidth="2" strokeDasharray="3 3" />
          ))}
        </g>
      ))}
      <rect x="160" y="94" width="36" height="68" fill="#B8C6DD" {...ink} />
      <rect x="167" y="72" width="22" height="22" fill="#B8C6DD" {...ink} />
      <rect x="172" y="54" width="12" height="18" fill="#B8C6DD" {...ink} />
      <rect x="175" y="42" width="6" height="12" fill="#B8C6DD" {...thin} />
      <path d="M178 42V14" {...ink} />
      <path d="M168 100v56M178 100v56M188 100v56M174 78v12M182 78v12" stroke="#8597B8" strokeWidth="1.4" />
      <rect x="210" y="86" width="26" height="76" fill="#CFD9EA" {...ink} />
      <path d="M210 86Q223 58 236 86Z" fill="#E8EEF3" {...ink} />
      <path d="M214 78Q223 62 232 78M218 70Q223 60 228 70" stroke={INK} strokeWidth="1.1" fill="none" />
      <path d="M223 62V30" {...ink} />
      <path d="M216 94v62M223 94v62M230 94v62" stroke="#8597B8" strokeWidth="1.3" />
      <rect y="160" width="320" height="40" fill="#7FB8E0" />
      <path d="M0 160H320" {...thin} />
      <path d="M130 176h24M220 186h30M260 172h18" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7" />
      <ellipse cx="56" cy="168" rx="42" ry="8" fill="#A6CFA0" {...ink} />
      <path d="M42 166L47 136H65L70 166Z" fill="#E9DCC5" {...ink} />
      <path d="M49 136L53 100Q56 94 59 100L63 136Z" fill="#7FC4B4" {...ink} />
      <path d="M58 106L66 80" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M58 106L66 80" stroke="#7FC4B4" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="63.5" y="72" width="6" height="7" rx="1" fill="#7FC4B4" {...thin} />
      <ellipse className="pc-flame" cx="66.5" cy="67" rx="3" ry="4.6" fill="#F28C38" />
      <circle cx="56" cy="94" r="5" fill="#7FC4B4" {...thin} />
      <path d="M51 90l-3-5M54 88l-1-6M58 88l1-6M61 90l3-5" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      <rect x="49" y="110" width="5" height="9" fill="#7FC4B4" {...thin} />
      <path d="M110 44q5-5 10 0q5-5 10 0M240 30q4-4 8 0q4-4 8 0" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </>
  );
}

function Seattle() {
  const trees = [8, 24, 40, 58, 76, 94];
  return (
    <>
      <Sky id="sea" from="#DAE8FF" to="#F6FAFF" />
      <g>
        <Puff x={30} y={36} s={0.9} />
        <path className="pc-rain" d="M30 52l-4 12M44 54l-4 12M58 52l-4 12" stroke="#7FB2FF" strokeWidth="2" strokeLinecap="round" />
      </g>
      <path d="M176 150L230 74Q240 66 250 74L312 150Z" fill="#B9C6DD" {...ink} />
      <path d="M215 96L230 74Q240 66 250 74L266 96L256 91L248 100L240 92L232 100L224 92Z" fill="#fff" {...thin} />
      <rect y="148" width="320" height="52" fill="#6FA8DC" />
      <path d="M200 166h26M250 190h30M20 188h20" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7" />
      <path d="M0 150Q60 132 112 146L118 152H0Z" fill="#7FBF8E" {...thin} />
      {trees.map((x, k) => (
        <path key={x} d={`M${x} 152l9-${26 + (k % 2) * 8} 9 ${26 + (k % 2) * 8}Z`} fill="#3F8A5E" {...thin} />
      ))}
      <path d="M96 200V172Q150 160 204 172V200Z" fill="#9ED39A" {...thin} />
      <path d="M139 172L147 112H153L161 172H155L150 128L145 172Z" fill="#fff" {...ink} />
      <rect x="143" y="108" width="14" height="5" fill="#fff" {...thin} />
      <path d="M147 78L145 108M153 78L155 108" {...ink} />
      <path d="M120 72Q150 86 180 72Q150 60 120 72Z" fill="#E8EEF3" {...ink} />
      <path d="M134 66Q150 52 166 66Z" fill="#fff" {...ink} />
      <path d="M150 56V24" {...ink} />
      <g className="pc-bob">
        <path d="M216 172H288L281 184H224Z" fill="#fff" {...ink} />
        <path d="M218 176H286" stroke="#3FA672" strokeWidth="3" />
        <rect x="232" y="160" width="40" height="12" fill="#fff" {...thin} />
        <rect x="248" y="150" width="6" height="10" fill="#3FA672" {...thin} />
      </g>
    </>
  );
}

function Boston() {
  const homes = [0, 48, 96];
  return (
    <>
      <Sky id="bos" from="#FFE4DB" to="#FFF7F3" />
      <Puff x={220} y={34} s={0.7} />
      <rect x="186" y="148" width="134" height="52" fill="#6FA8DC" />
      <path d="M196 166h22M286 190h22" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7" />
      {homes.map((x, k) => (
        <g key={x}>
          <rect x={x} y={92 + (k % 2) * 6} width="48" height={80 - (k % 2) * 6} fill={k % 2 ? "#B8664D" : "#C9755B"} {...ink} />
          <path d={`M${x - 2} ${92 + (k % 2) * 6}h52`} stroke={INK} strokeWidth="4" strokeLinecap="round" />
          {[0, 1].map((r) => (
            <g key={r}>
              <rect x={x + 8} y={104 + (k % 2) * 6 + r * 22} width="12" height="14" fill="#FFF4DC" {...thin} />
              <rect x={x + 28} y={104 + (k % 2) * 6 + r * 22} width="12" height="14" fill="#FFF4DC" {...thin} />
            </g>
          ))}
          <rect x={x + 18} y="150" width="12" height="22" fill="#2F3B52" {...thin} />
          <path d={`M${x + 14} 172h20M${x + 16} 166h16`} stroke={INK} strokeWidth="1.6" />
        </g>
      ))}
      <rect x="150" y="104" width="22" height="68" fill="#C9755B" {...ink} />
      <rect x="152" y="84" width="18" height="20" fill="#fff" {...ink} />
      <rect x="155" y="68" width="12" height="16" fill="#fff" {...ink} />
      <path d="M155 68L161 30L167 68Z" fill="#fff" {...ink} />
      <path d="M157 124v-8q4-6 8 0v8Z" fill="#2F3B52" {...thin} />
      <circle className="pc-glow" cx="161" cy="76" r="2.6" fill="#FFD84A" />
      <rect y="170" width="186" height="30" fill="#E9DCC5" />
      <path d="M0 170H186" {...thin} />
      <path d="M12 184h6M34 190h6M60 182h6M88 188h6M120 184h6M150 190h6" stroke="#C9B79C" strokeWidth="3" strokeLinecap="round" />
      <g className="pc-bob">
        <path d="M212 166H304L296 180H220Z" fill="#3A3F5C" {...ink} />
        <path d="M216 170H300" stroke="#fff" strokeWidth="2" />
        {[234, 256, 278].map((x, k) => (
          <g key={x}>
            <path d={`M${x} 166V${96 + k * 4}`} {...ink} />
            <path d={`M${x - 12 + k} ${112 + k * 4}q12 4 ${24 - k * 2} 0v14q-12 4-${24 - k * 2} 0Z`} fill="#fff" {...thin} />
            <path d={`M${x - 9 + k} ${134 + k * 3}q9 3 ${18 - k * 2} 0v12q-9 3-${18 - k * 2} 0Z`} fill="#fff" {...thin} />
          </g>
        ))}
        <path d="M256 96l10 3-10 3" fill="#E25C5C" {...thin} />
      </g>
    </>
  );
}

function Austin() {
  const bats = [
    [214, 64],
    [236, 50],
    [258, 70],
    [280, 44],
    [300, 60],
  ];
  return (
    <>
      <Sky id="aus" from="#FFE0C7" to="#FFF4E8" />
      <circle cx="262" cy="96" r="30" fill="#FFB47A" opacity=".85" />
      <path d="M0 140Q70 116 150 132T320 124V170H0Z" fill="#E9C8A6" />
      <rect x="86" y="122" width="148" height="46" fill="#F2C9B8" {...ink} />
      {[96, 108, 120, 200, 212, 224].map((x) => (
        <path key={x} d={`M${x} 130v32`} stroke="#C9967F" strokeWidth="1.6" />
      ))}
      <rect x="138" y="110" width="44" height="58" fill="#F2C9B8" {...ink} />
      <path d="M134 110L160 94L186 110Z" fill="#F2C9B8" {...ink} />
      {[146, 154, 162, 170].map((x) => (
        <path key={x} d={`M${x + 2} 116v46`} stroke="#C9967F" strokeWidth="1.6" />
      ))}
      <rect x="144" y="74" width="32" height="20" fill="#F2C9B8" {...ink} />
      {[150, 158, 166].map((x) => (
        <path key={x} d={`M${x + 2} 78v12`} stroke="#C9967F" strokeWidth="1.4" />
      ))}
      <path d="M142 74C142 44 152 34 160 34C168 34 178 44 178 74Z" fill="#F2C9B8" {...ink} />
      <path d="M151 72C151 50 155 42 160 40M169 72C169 50 165 42 160 40" stroke="#C9967F" strokeWidth="1.4" fill="none" />
      <rect x="156" y="24" width="8" height="11" fill="#F2C9B8" {...thin} />
      <path d="M160 24V14" {...ink} />
      <circle cx="160" cy="12" r="2.6" fill="#E9A92F" {...thin} />
      <rect y="168" width="320" height="32" fill="#8FC9D9" />
      <path d="M0 160H320V168H0Z" fill="#E9DCC5" {...ink} />
      {[0, 64, 128, 192, 256].map((x) => (
        <path key={x} d={`M${x + 4} 200V176Q${x + 32} 160 ${x + 60} 176V200`} fill="#E9DCC5" {...ink} />
      ))}
      {bats.map(([x, y], k) => (
        <path
          key={x}
          className="pc-bat"
          style={{ animationDelay: `${k * -0.7}s` }}
          d={`M${x - 6} ${y}q3-4 6-1q3-3 6 1q-3-1-6 2q-3-3-6-2Z`}
          fill={INK}
        />
      ))}
    </>
  );
}

function LasVegas() {
  const bulbs = Array.from({ length: 14 }, (_, k) => {
    const t = (k / 14) * Math.PI * 2;
    return [110 + Math.cos(t) * 50, 92 + Math.sin(t) * 31];
  });
  return (
    <>
      <Sky id="las" from="#FAD6EA" to="#FFF3EF" />
      {[
        [40, 26],
        [190, 20],
        [296, 36],
      ].map(([x, y]) => (
        <path key={x} className="pc-twinkle" d={`M${x} ${y - 5}l1.4 3.6 3.6 1.4-3.6 1.4L${x} ${y + 5}l-1.4-3.6-3.6-1.4 3.6-1.4Z`} fill="#E9A92F" />
      ))}
      <path d="M0 140L50 104l40 20 50-30 60 34 50-28 70 36V170H0Z" fill="#D8C1E6" />
      {[
        [236, 96, 20],
        [258, 80, 22],
        [282, 104, 24],
      ].map(([x, y, w]) => (
        <g key={x}>
          <rect x={x} y={y} width={w} height={170 - y} fill="#B3A4D6" {...thin} />
          {Array.from({ length: Math.floor((160 - y) / 10) }, (_, k) => (
            <path key={k} d={`M${x + 5} ${y + 7 + k * 10}h${w - 10}`} stroke="#FFE08A" strokeWidth="2" strokeDasharray="2 4" />
          ))}
        </g>
      ))}
      <rect y="168" width="320" height="32" fill="#F2D3B0" />
      <path d="M0 168H320" {...thin} />
      <rect x="106" y="120" width="8" height="50" fill="#8597B8" {...ink} />
      <ellipse cx="110" cy="92" rx="56" ry="36" fill="#fff" {...ink} />
      <ellipse cx="110" cy="92" rx="44" ry="25" fill="none" stroke="#D9469E" strokeWidth="2.4" className="pc-neon-ring" />
      {bulbs.map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r="2.4" fill="#FFD84A" className={k % 2 ? "pc-bulb" : "pc-bulb pc-bulb-alt"} />
      ))}
      <text x="110" y="86" textAnchor="middle" className="pc-sign-small">
        WELCOME TO
      </text>
      <text x="110" y="104" textAnchor="middle" className="pc-sign-big">
        Las Vegas
      </text>
      <Palm x={196} y={172} h={66} lean={10} s={0.95} />
      <Palm x={40} y={172} h={52} lean={-8} s={0.8} />
    </>
  );
}

function MusicCity() {
  const notes = [
    [168, 70],
    [190, 50],
    [150, 46],
  ];
  return (
    <>
      <Sky id="bna" from="#FFE6BF" to="#FFF8EC" />
      {[
        [40, 26],
        [100, 40],
        [290, 30],
      ].map(([x, y]) => (
        <path key={x} className="pc-twinkle" d={`M${x} ${y - 5}l1.4 3.6 3.6 1.4-3.6 1.4L${x} ${y + 5}l-1.4-3.6-3.6-1.4 3.6-1.4Z`} fill="#E9A92F" />
      ))}
      <rect x="168" y="96" width="30" height="80" fill="#CFD9EA" {...thin} />
      <rect x="252" y="88" width="34" height="88" fill="#CFD9EA" {...thin} />
      <rect x="206" y="72" width="40" height="104" fill="#B3C1D9" {...ink} />
      <path d="M206 72l6-22 6 22ZM234 72l6-22 6 22Z" fill="#B3C1D9" {...ink} />
      <rect x="218" y="62" width="16" height="10" fill="#B3C1D9" {...thin} />
      {[86, 100, 114, 128, 142, 156].map((y) => (
        <path key={y} d={`M212 ${y}h28`} stroke="#8597B8" strokeWidth="1.6" />
      ))}
      <rect y="170" width="320" height="30" fill="#E9D7B9" />
      <path d="M0 170H320" {...thin} />
      <rect x="22" y="104" width="124" height="68" fill="#F4C27A" {...ink} />
      <path d="M22 118h124" {...ink} />
      {[22, 42, 62, 82, 102, 122].map((x, k) => (
        <path key={x} d={`M${x} 118h20v8q-10 6-20 0Z`} fill={k % 2 ? "#fff" : "#E25C5C"} {...thin} />
      ))}
      <rect x="40" y="78" width="88" height="22" rx="5" fill={INK} {...ink} />
      <text x="84" y="93" textAnchor="middle" className="pc-neon">
        LIVE MUSIC
      </text>
      <rect x="72" y="138" width="22" height="34" fill="#8A4B3A" {...thin} />
      <rect x="32" y="136" width="30" height="20" fill="#FFF4DC" {...thin} />
      <rect x="104" y="136" width="30" height="20" fill="#FFF4DC" {...thin} />
      <g transform="rotate(-28 272 160)">
        <rect x="267" y="88" width="10" height="46" fill="#8A5A3B" {...thin} />
        <rect x="265" y="78" width="14" height="12" rx="2" fill="#6B4029" {...thin} />
        <circle cx="272" cy="168" r="18" fill="#E9A92F" {...ink} />
        <circle cx="272" cy="142" r="13" fill="#E9A92F" {...ink} />
        <path d="M260 152h24" stroke="#E9A92F" strokeWidth="8" />
        <circle cx="272" cy="152" r="5" fill={INK} />
        <rect x="264" y="170" width="16" height="4" fill="#6B4029" />
        <path d="M270 90V172M274 90V172" stroke="#fff" strokeWidth=".8" />
      </g>
      {notes.map(([x, y], k) => (
        <g key={x} className="pc-note" style={{ animationDelay: `${k * -1.1}s` }}>
          <ellipse cx={x} cy={y} rx="4" ry="3" fill={INK} transform={`rotate(-20 ${x} ${y})`} />
          <path d={`M${x + 3.6} ${y - 1}V${y - 16}l6 3`} stroke={INK} strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </g>
      ))}
    </>
  );
}

function Aloha() {
  return (
    <>
      <Sky id="hnl" from="#FFE0EA" to="#FFF7F0" />
      <circle cx="232" cy="70" r="30" fill="#FFB47A" opacity=".9" />
      <Puff x={60} y={36} s={0.7} />
      <path d="M140 142Q160 98 204 92Q246 88 276 116Q296 130 320 134V150H140Z" fill="#9CCB8E" {...ink} />
      <path d="M178 110q8 14 4 30M214 98q6 18 2 40M250 104q2 16-4 34" stroke="#6FA765" strokeWidth="1.6" fill="none" />
      <defs>
        <linearGradient id="pc-sea-hnl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6BC4D8" />
          <stop offset="1" stopColor="#3FA0C4" />
        </linearGradient>
      </defs>
      <rect y="142" width="320" height="58" fill="url(#pc-sea-hnl)" />
      <path className="pc-wave" d="M150 160q10-6 20 0t20 0 20 0M230 176q10-6 20 0t20 0" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M0 200V172Q60 164 130 178Q166 186 176 200Z" fill="#F7DDAE" {...ink} />
      <Palm x={40} y={178} h={100} lean={22} />
      <Palm x={92} y={182} h={72} lean={-16} s={0.85} />
      <path d="M126 186q-4-30 6-50 10 20 6 50Z" fill="#E8789A" {...ink} />
      <path d="M130 142q2 20 0 40" stroke="#fff" strokeWidth="2" fill="none" />
      <g transform="translate(292 180)">
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx="0" cy="-10" rx="7" ry="10" transform={`rotate(${a})`} fill="#EE6A5A" {...thin} />
        ))}
        <circle r="4" fill="#FFD84A" {...thin} />
      </g>
    </>
  );
}




function CrescentCity() {
  const houses = [
    [-4, 74, "#C9B4F0"],
    [70, 82, "#9EDBD2"],
    [152, 70, "#FFE08A"],
    [222, 102, "#F7B2A5"],
  ] as const;
  const beadColors = ["#8E62D9", "#3FA672", "#E9B42F"];
  const curve = (x: number) => 18 + 22 * (1 - ((x - 160) / 170) ** 2);
  return (
    <>
      <Sky id="msy" from="#EDE4FB" to="#FAF7FF" />
      {houses.map(([x, w, c], i) => {
        const top = 66 + (i % 2) * 8;
        return (
          <g key={x}>
            <rect x={x} y={top} width={w} height={158 - top} fill={c} {...ink} />
            <path d={`M${x - 4} ${top}h${w + 8}`} stroke={INK} strokeWidth="4" strokeLinecap="round" />
            {[0.22, 0.62].map((f) => (
              <rect key={f} x={x + w * f} y={top + 10} width="12" height="22" fill="#5B6B85" {...thin} />
            ))}
            <path d={`M${x} ${top + 42}h${w}`} stroke={INK} strokeWidth="2.4" />
            <path d={`M${x} ${top + 52}h${w}`} stroke={INK} strokeWidth="1.2" />
            {Array.from({ length: Math.floor(w / 7) }, (_, k) => (
              <path key={k} d={`M${x + 4 + k * 7} ${top + 42}v10`} stroke={INK} strokeWidth="1" />
            ))}
            <circle cx={x + w * 0.3} cy={top + 58} r="5" fill="#3FA672" {...thin} />
            <circle cx={x + w * 0.75} cy={top + 58} r="5" fill="#3FA672" {...thin} />
            <rect x={x + w / 2 - 7} y={top + 66} width="14" height={158 - top - 66} fill="#6B4029" {...thin} />
          </g>
        );
      })}
      <rect y="156" width="320" height="44" fill="#CFC8DE" />
      <path d="M0 156H320M0 186H320M0 192H320" stroke={INK} strokeWidth="1.4" />
      <g className="pc-bob" style={{ animationDuration: "6s" }}>
        <path d="M110 128V108" {...thin} />
        <rect x="56" y="128" width="130" height="50" rx="8" fill="#3FA672" {...ink} />
        <rect x="56" y="124" width="130" height="8" rx="4" fill="#2F7D55" {...ink} />
        {[64, 88, 112, 136, 160].map((x) => (
          <rect key={x} x={x} y="138" width="18" height="14" rx="2" fill="#FFF4DC" {...thin} />
        ))}
        <rect x="56" y="160" width="130" height="5" fill="#E9B42F" />
        <circle cx="80" cy="182" r="6" fill={INK} />
        <circle cx="162" cy="182" r="6" fill={INK} />
      </g>
      <path d="M296 186V120" stroke={INK} strokeWidth="3" />
      <path d="M288 120h16l-3-14h-10Z" fill="#FFF4DC" {...ink} />
      <ellipse className="pc-flame" cx="296" cy="113" rx="3" ry="4.5" fill="#F28C38" />
      <path d={`M0 ${curve(0)}Q160 ${curve(160) * 2 - (curve(0) + curve(320)) / 2} 320 ${curve(320)}`} {...thin} fill="none" />
      {Array.from({ length: 40 }, (_, k) => 4 + k * 8).map((x, k) => (
        <circle key={x} cx={x} cy={curve(x) + 1} r="3.4" fill={beadColors[k % 3]} stroke={INK} strokeWidth=".8" />
      ))}
    </>
  );
}

const scenes: Record<string, () => React.ReactElement> = {
  "new-york": NewYork,
  seattle: Seattle,
  nashville: MusicCity,
  honolulu: Aloha,
  boston: Boston,
  austin: Austin,
  "las-vegas": LasVegas,
  "new-orleans": CrescentCity,
};

export function Postcard({ d }: { d: Destination }) {
  const Scene = scenes[d.id] ?? MusicCity;
  return (
    <figure className="postcard" style={{ "--accent": d.color } as React.CSSProperties}>
      <div className="postcard-scene">
        <svg viewBox="0 0 320 200" role="img" aria-label={`Illustrated postcard of ${d.city}, ${d.state}`}>
          <Scene />
        </svg>
      </div>
      <div className="postcard-stamp" aria-hidden="true">
        <span className="postcard-stamp-code">{d.code}</span>
        <span className="postcard-stamp-air">Air mail</span>
      </div>
      <svg className="postcard-postmark" viewBox="0 0 120 70" aria-hidden="true">
        <circle cx="35" cy="35" r="26" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="35" cy="35" r="20" fill="none" stroke="currentColor" strokeWidth="1" />
        <text x="35" y="33" textAnchor="middle">
          MBY
        </text>
        <text x="35" y="44" textAnchor="middle" className="postcard-postmark-sm">
          {d.code}
        </text>
        <path d="M64 22c8-5 14 5 22 0s14 5 22 0M64 35c8-5 14 5 22 0s14 5 22 0M64 48c8-5 14 5 22 0s14 5 22 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <figcaption>
        <span className="postcard-greet">Greetings from</span>
        <span className="postcard-city">{d.city}</span>
      </figcaption>
    </figure>
  );
}

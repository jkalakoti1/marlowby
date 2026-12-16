/**
 * Illustrated postcard scenes, one per destination. Flat shapes with an ink outline so they
 * read as drawings. Every scene uses a 320 x 200 canvas. Small loops (petals, flags, lanterns,
 * boats, windmill sails) are animated in CSS and stop under prefers-reduced-motion.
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

function Kyoto() {
  const cx = 116;
  const tiers = [0, 1, 2, 3, 4];
  return (
    <>
      <Sky id="kyoto" from="#FFE1EA" to="#FFF8F2" />
      <circle cx="250" cy="62" r="24" fill="#F7A9BE" opacity=".55" />
      <Puff x={36} y={46} s={0.8} />
      <Puff x={196} y={34} s={0.6} />
      <path d="M0 142L52 112l40 20 58-36 60 34 50-26 60 22V200H0Z" fill="#F6CFDA" />
      <path d="M0 170H320V200H0Z" fill="#EFDCC9" />
      <path d="M0 170H320" {...thin} />

      {/* Pagoda */}
      <rect x={cx - 36} y="164" width="72" height="8" rx="2" fill="#D9C3AE" {...ink} />
      {tiers.map((i) => {
        const bw = 40 - i * 5;
        const rw = 68 - i * 8;
        const top = 164 - i * 22 - 13;
        return (
          <g key={i}>
            <rect x={cx - bw / 2} y={top} width={bw} height="13" fill="#FCE6D6" {...ink} />
            <rect x={cx - 4} y={top + 4} width="8" height="9" fill="#E25C5C" {...thin} />
            <path
              d={`M${cx - rw / 2} ${top + 2}Q${cx - rw / 2 + 9} ${top - 1} ${cx - bw / 2 - 4} ${top - 8}H${cx + bw / 2 + 4}Q${cx + rw / 2 - 9} ${top - 1} ${cx + rw / 2} ${top + 2}Q${cx} ${top - 2} ${cx - rw / 2} ${top + 2}Z`}
              fill="#3A3F5C"
              {...ink}
            />
          </g>
        );
      })}
      <path d={`M${cx} 55V28`} {...ink} fill="none" />
      {[48, 42, 36].map((y) => (
        <circle key={y} cx={cx} cy={y} r="2.6" fill="#E9B42F" {...thin} />
      ))}

      {/* Torii */}
      <rect x="236" y="116" width="7" height="54" fill="#E25C5C" {...ink} />
      <rect x="272" y="116" width="7" height="54" fill="#E25C5C" {...ink} />
      <rect x="230" y="126" width="56" height="6" fill="#E25C5C" {...ink} />
      <path d="M222 110Q258 102 294 110V117Q258 110 222 117Z" fill="#2D2F44" {...ink} />
      <rect x="254" y="116" width="8" height="10" fill="#2D2F44" {...thin} />

      {/* Cherry branch */}
      <path d="M-4 16C28 22 52 30 84 24M42 25c8 10 10 20 18 26" stroke="#6B4A3A" strokeWidth="3.4" fill="none" strokeLinecap="round" />
      {[
        [20, 16],
        [44, 24],
        [66, 26],
        [86, 22],
        [52, 40],
        [62, 52],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="6" fill="#F7A6BE" {...thin} />
          <circle cx={x} cy={y} r="1.6" fill="#D9537A" />
        </g>
      ))}
      <g className="pc-petals" fill="#F7A6BE">
        <ellipse className="pc-petal" cx="70" cy="70" rx="3" ry="2" />
        <ellipse className="pc-petal" cx="150" cy="40" rx="3" ry="2" />
        <ellipse className="pc-petal" cx="200" cy="60" rx="3" ry="2" />
      </g>
    </>
  );
}

function Oaxaca() {
  const flags = [18, 56, 94, 132, 170, 208, 246, 284];
  const colors = ["#EE7A4C", "#E9B42F", "#E8789A", "#3FA672", "#3F86DB", "#8E62D9"];
  const curve = (x: number) => 20 + 22 * (1 - ((x - 160) / 170) ** 2);
  return (
    <>
      <Sky id="oaxaca" from="#FFE4D2" to="#FFF7EE" />
      <circle cx="236" cy="80" r="30" fill="#FFB47A" opacity=".8" />
      <circle cx="236" cy="80" r="40" fill="none" stroke="#FFB47A" strokeWidth="2" strokeDasharray="3 7" opacity=".7" />
      <path d="M0 150Q80 122 160 140T320 132V200H0Z" fill="#F7D2B6" />
      <path d="M0 172H320V200H0Z" fill="#F0C49A" />
      <path d="M0 172H320" {...thin} />

      {/* Church */}
      <rect x="206" y="112" width="88" height="60" fill="#FFF3E6" {...ink} />
      <rect x="194" y="86" width="22" height="86" fill="#F6C9A4" {...ink} />
      <rect x="284" y="86" width="22" height="86" fill="#F6C9A4" {...ink} />
      <path d="M194 86Q205 70 216 86Z" fill="#EE7A4C" {...ink} />
      <path d="M284 86Q295 70 306 86Z" fill="#EE7A4C" {...ink} />
      <path d="M226 112Q250 72 274 112Z" fill="#EE7A4C" {...ink} />
      <path d="M250 80V66M245 71h10" {...ink} fill="none" />
      <path d="M240 172v-22q10-14 20 0v22Z" fill="#8A5236" {...ink} />
      <path d="M201 108v-8q4-6 8 0v8ZM291 108v-8q4-6 8 0v8Z" fill="#8A5236" {...thin} />
      <circle cx="250" cy="128" r="6" fill="#FFD9A0" {...thin} />

      {/* Organ-pipe cactus */}
      {[
        [26, 110, 60],
        [42, 94, 76],
        [58, 116, 54],
      ].map(([x, y, h]) => (
        <g key={x}>
          <rect x={x} y={y} width="15" height={h} rx="7.5" fill="#4FAE7E" {...ink} />
          <path d={`M${x + 7.5} ${y + 8}V${y + h - 4}`} stroke="#2F8A5E" strokeWidth="1.5" />
        </g>
      ))}

      {/* Agave */}
      <g fill="#7FB89A" {...ink}>
        <path d="M118 174Q100 150 92 136Q112 150 124 172Z" />
        <path d="M122 174Q120 146 126 126Q132 150 130 174Z" />
        <path d="M128 174Q146 150 160 140Q150 158 134 176Z" />
        <path d="M114 176Q96 166 84 166Q100 172 118 178Z" />
        <path d="M134 176Q152 166 166 168Q150 174 132 178Z" />
      </g>

      {/* Papel picado */}
      <path d={`M0 ${curve(0)}Q160 ${curve(160) * 2 - (curve(0) + curve(320)) / 2} 320 ${curve(320)}`} {...thin} fill="none" />
      {flags.map((x, i) => {
        const y = curve(x);
        return (
          <g key={x} className="pc-flag" style={{ "--i": i } as React.CSSProperties}>
            <path
              d={`M${x - 13} ${y}H${x + 13}V${y + 22}l-4.3 4-4.3-4-4.4 4-4.3-4-4.4 4-4.3-4Z`}
              fill={colors[i % colors.length]}
              {...thin}
            />
            <path d={`M${x} ${y + 6}l4 5-4 5-4-5Z`} fill="#fff" opacity=".85" />
          </g>
        );
      })}
    </>
  );
}

function Amalfi() {
  const houses = [
    [178, 120, 26, 22, "#FFE08A"],
    [206, 106, 28, 26, "#F7B2A5"],
    [236, 94, 26, 24, "#FFF3E6"],
    [264, 86, 30, 26, "#A9D8E8"],
    [296, 92, 26, 24, "#F4C27A"],
    [188, 142, 30, 24, "#FFF3E6"],
    [220, 130, 28, 26, "#F4C27A"],
    [250, 120, 30, 28, "#FFE08A"],
    [282, 118, 38, 30, "#F7B2A5"],
    [204, 160, 32, 26, "#A9D8E8"],
    [238, 152, 32, 28, "#F7B2A5"],
    [272, 150, 46, 30, "#FFF3E6"],
  ] as const;
  return (
    <>
      <Sky id="amalfi" from="#FFF0C8" to="#FFFBF0" />
      <circle cx="62" cy="50" r="24" fill="#FFD66B" opacity=".9" />
      <Puff x={110} y={36} s={0.7} />
      <defs>
        <linearGradient id="pc-sea-amalfi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7EC3E8" />
          <stop offset="1" stopColor="#4A9BD1" />
        </linearGradient>
      </defs>
      <rect y="128" width="320" height="72" fill="url(#pc-sea-amalfi)" />
      <path d="M20 146h22M70 160h30M120 150h18M30 178h26" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7" />

      {/* Cliff and village */}
      <path d="M150 200L168 122Q190 82 232 72Q282 62 320 72V200Z" fill="#E8C79E" {...ink} />
      <path d="M172 112Q192 80 232 72Q282 62 320 72V82Q282 72 240 82Q204 90 186 112Q178 118 172 112Z" fill="#6FBF8E" {...thin} />
      <circle cx="196" cy="96" r="6" fill="#3FA672" {...thin} />
      <circle cx="300" cy="74" r="6" fill="#3FA672" {...thin} />
      {houses.map(([x, y, w, h, c]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width={w} height={h} fill={c} {...thin} />
          <rect x={x + w / 2 - 3} y={y + h / 2 - 4} width="6" height="8" rx="1" fill="#5B6B85" />
        </g>
      ))}
      <path d="M238 94a12 12 0 0 1 24 0Z" fill="#3FA672" {...thin} />
      <path d="M241 90h18M243 86h14" stroke="#E9B42F" strokeWidth="1.6" />
      <path d="M250 82v-8M246 77h8" {...thin} fill="none" />

      {/* Sailboat */}
      <g className="pc-bob">
        <path d="M60 160H114L106 171H68Z" fill="#fff" {...ink} />
        <path d="M86 160V114" {...ink} fill="none" />
        <path d="M88 118L88 154L116 154Z" fill="#fff" {...ink} />
        <path d="M84 120L84 154L62 154Z" fill="#FFE08A" {...ink} />
        <path d="M86 114l8 3-8 3" fill="#EE6A5A" {...thin} />
      </g>

      {/* Lemon branch */}
      <path d="M-4 194Q30 174 72 182" stroke="#6B4A3A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="24" cy="174" rx="12" ry="5" transform="rotate(-30 24 174)" fill="#3FA672" {...thin} />
      <ellipse cx="70" cy="172" rx="12" ry="5" transform="rotate(20 70 172)" fill="#3FA672" {...thin} />
      <ellipse cx="40" cy="186" rx="13" ry="10" transform="rotate(-20 40 186)" fill="#FFD84A" {...ink} />
      <ellipse cx="60" cy="192" rx="11" ry="8.5" transform="rotate(15 60 192)" fill="#FFD84A" {...ink} />
      <path d="M35 182a5 4 0 0 1 6-3" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
    </>
  );
}

function Marrakech() {
  const arches = [80, 110, 140];
  return (
    <>
      <Sky id="marrakech" from="#FFE5CF" to="#FFF6EC" />
      <circle cx="72" cy="58" r="26" fill="#FFB47A" opacity=".85" />
      <Puff x={250} y={40} s={0.6} />
      <path d="M0 160Q80 138 160 156T320 148V200H0Z" fill="#F2C08F" />

      {/* Minaret */}
      <rect x="190" y="62" width="40" height="112" fill="#E7A77A" {...ink} />
      <rect x="190" y="68" width="40" height="7" fill="#3FA672" {...thin} />
      {arches.map((y) => (
        <g key={y}>
          <path d={`M200 ${y + 16}v-10q5-7 10 0v10Z`} fill="#9C5F38" {...thin} />
          <path d={`M212 ${y + 16}v-10q4-6 8 0v10Z`} fill="#9C5F38" {...thin} />
        </g>
      ))}
      {[190, 198, 206, 214, 222].map((x) => (
        <rect key={x} x={x} y="55" width="6" height="7" fill="#E7A77A" {...thin} />
      ))}
      <rect x="202" y="34" width="16" height="21" fill="#E7A77A" {...ink} />
      <path d="M206 48v-6q4-5 8 0v6Z" fill="#9C5F38" {...thin} />
      <path d="M200 34q10-12 20 0Z" fill="#E7A77A" {...ink} />
      <path d="M210 24V14" {...thin} fill="none" />
      {[
        [24, 3.2],
        [17, 2.6],
        [11, 2],
      ].map(([y, r]) => (
        <circle key={y} cx="210" cy={y} r={r} fill="#E9B42F" {...thin} />
      ))}

      <Palm x={118} y={172} h={70} lean={-12} />
      <Palm x={278} y={176} h={58} lean={14} s={0.9} />
      <path d="M0 182Q100 166 200 184T320 178V200H0Z" fill="#E9A96B" />
      <path d="M0 182Q100 166 200 184T320 178" {...thin} fill="none" />
    </>
  );
}

function Kerala() {
  return (
    <>
      <Sky id="kerala" from="#DFF3E6" to="#F7FCF8" />
      <circle cx="250" cy="48" r="20" fill="#FFE29A" />
      <Puff x={150} y={34} s={0.7} />
      <path d="M0 132Q60 102 120 126T240 116T320 122V200H0Z" fill="#BFE3C9" />
      <rect y="150" width="320" height="50" fill="#9ED8D0" />
      <path d="M20 170h26M140 186h30M240 192h20M100 160h14" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".75" />
      <path d="M0 150Q46 142 100 152V158H0Z" fill="#6FBF8E" {...thin} />
      <Palm x={34} y={156} h={92} lean={28} />
      <Palm x={78} y={156} h={70} lean={40} s={0.85} />

      {/* Houseboat */}
      <g className="pc-bob">
        <ellipse cx="230" cy="182" rx="70" ry="5" fill="#fff" opacity=".35" />
        <path d="M148 158Q158 178 200 178H268Q298 176 306 156Z" fill="#8A5A3B" {...ink} />
        <path d="M150 160H304" stroke="#6B4029" strokeWidth="2" />
        <path d="M164 158Q168 128 198 126H262Q290 128 294 158Z" fill="#E2B979" {...ink} />
        {[184, 204, 224, 244, 264, 282].map((x) => (
          <path key={x} d={`M${x} 128q-4 15 0 30`} stroke="#C79A55" strokeWidth="1.6" fill="none" />
        ))}
        {[180, 210, 240, 268].map((x) => (
          <rect key={x} x={x} y="146" width="16" height="10" rx="2" fill="#4A3426" {...thin} />
        ))}
      </g>
    </>
  );
}

function Cusco() {
  return (
    <>
      <Sky id="cusco" from="#ECE2FB" to="#FAF7FF" />
      <circle cx="58" cy="46" r="20" fill="#FFD9A0" />
      <Puff x={130} y={30} s={0.65} />
      <path d="M0 132L40 92l30 20 40-50 40 50 40-30 40 40 40-50 50 40V200H0Z" fill="#D8CBF3" />
      <path d="M100 76l10-14 10 14-6-4-4 6-4-6ZM260 86l10-14 10 14-6-4-4 6-4-6Z" fill="#fff" />

      {/* Huayna Picchu */}
      <path d="M196 186Q214 126 236 86Q250 62 262 84Q282 124 304 186Z" fill="#7CC08E" {...ink} />
      <path d="M226 120q14-4 26 2M216 146q24-6 46 0" stroke="#5F9E6A" strokeWidth="1.6" fill="none" strokeLinecap="round" />

      {/* Terraced hill */}
      <path d="M0 200V146Q70 124 160 138L176 200Z" fill="#A6D9A0" {...ink} />
      {[156, 168, 180, 192].map((y, i) => (
        <path key={y} d={`M0 ${y}Q70 ${y - 18 + i * 2} ${160 + i * 4} ${y - 8}`} stroke="#5F9E6A" strokeWidth="1.6" fill="none" />
      ))}
      <path d="M150 186H320V200H150Z" fill="#B9DFA9" />
      <path d="M150 186H320" {...thin} />

      {/* Llama */}
      <g transform="translate(-48 4)">
        <circle cx="201" cy="156" r="5" fill="#FFF8EE" {...thin} />
        {[208, 216, 232, 240].map((x) => (
          <rect key={x} x={x} y="166" width="5" height="18" rx="2" fill="#FFF8EE" {...thin} />
        ))}
        <ellipse cx="225" cy="160" rx="25" ry="14" fill="#FFF8EE" {...ink} />
        <path d="M214 148H238V163H214Z" fill="#8E62D9" {...thin} />
        <path d="M214 153H238M214 158H238" stroke="#E9B42F" strokeWidth="1.6" />
        <path d="M238 156Q244 132 245 118H256Q255 140 250 160Z" fill="#FFF8EE" {...ink} />
        <path d="M246 112l-2-11 6 8ZM254 110l1-11 4 9Z" fill="#FFF8EE" {...thin} />
        <circle cx="244" cy="101" r="2.4" fill="#E8789A" />
        <circle cx="255" cy="99" r="2.4" fill="#E9B42F" />
        <ellipse cx="252" cy="116" rx="10" ry="7" fill="#FFF8EE" {...ink} />
        <ellipse cx="261" cy="119" rx="5" ry="4" fill="#FFF8EE" {...thin} />
        <circle cx="254" cy="114" r="1.6" fill={INK} />
      </g>
    </>
  );
}

function Crete() {
  const homes = [
    [18, 120, 34, 28],
    [54, 112, 30, 36],
    [124, 124, 30, 26],
    [36, 150, 40, 30],
    [82, 148, 36, 30],
    [122, 152, 38, 30],
  ];
  return (
    <>
      <Sky id="crete" from="#DDEBFF" to="#F6FAFF" />
      <circle cx="262" cy="46" r="20" fill="#FFE08A" />
      <Puff x={170} y={40} s={0.7} />
      <rect y="140" width="320" height="60" fill="#5FA3E6" />
      <path d="M180 156h24M210 172h30M190 188h18" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7" />

      <path d="M0 200V128Q80 108 170 126Q220 136 228 200Z" fill="#F2E6D3" {...ink} />
      {homes.map(([x, y, w, h]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width={w} height={h} fill="#fff" {...thin} />
          <rect x={x + 5} y={y + h - 13} width="7" height="13" fill="#3F86DB" {...thin} />
          <rect x={x + w - 12} y={y + 6} width="6" height="6" fill="#3F86DB" />
        </g>
      ))}
      <rect x="88" y="86" width="36" height="36" fill="#fff" {...ink} />
      <path d="M88 86a18 18 0 0 1 36 0Z" fill="#3F86DB" {...ink} />
      <path d="M106 68v-9M102 63h8" {...thin} fill="none" />
      <path d="M100 122v-12q6-7 12 0v12Z" fill="#3F86DB" {...thin} />

      {/* Windmill on the headland */}
      <path d="M232 200Q240 152 296 150Q320 152 320 162V200Z" fill="#E9DCC5" {...ink} />
      <path d="M258 154L262 100H282L286 154Z" fill="#fff" {...ink} />
      <path d="M260 100Q272 84 284 100Z" fill="#3F86DB" {...ink} />
      <path d="M268 154v-12q4-5 8 0v12Z" fill="#3F86DB" {...thin} />
      <g className="pc-sails" style={{ transformOrigin: "272px 98px" }}>
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <g key={a} transform={`rotate(${a} 272 98)`}>
            <path d="M272 98V64" {...thin} />
            <path d="M273 66L286 70L273 92Z" fill="#fff" {...thin} />
          </g>
        ))}
        <circle cx="272" cy="98" r="3" fill={INK} />
      </g>
    </>
  );
}

function HoiAn() {
  const shops = [
    [-4, 76, "#FFD966"],
    [72, 84, "#FFE6A0"],
    [156, 72, "#F7C873"],
    [228, 96, "#FFE08A"],
  ] as const;
  const lanterns = [26, 66, 106, 146, 186, 226, 266, 300];
  const colors = ["#EE6A5A", "#E9B42F", "#F28C38", "#E8789A", "#22A99A"];
  const curve = (x: number) => 26 + 26 * (1 - ((x - 160) / 170) ** 2);
  return (
    <>
      <Sky id="hoian" from="#DAF2EE" to="#F6FCFB" />
      <circle cx="58" cy="40" r="18" fill="#FFE29A" />
      {shops.map(([x, w, c], i) => {
        const top = 94 + (i % 2) * 8;
        return (
          <g key={x}>
            <rect x={x} y={top} width={w} height={150 - top} fill={c} {...ink} />
            <path d={`M${x - 6} ${top}L${x + 8} ${top - 14}H${x + w - 8}L${x + w + 6} ${top}Z`} fill="#8A4B3A" {...ink} />
            <path d={`M${x} ${top + 20}H${x + w}`} stroke="#8A4B3A" strokeWidth="3" />
            <rect x={x + 10} y={top + 28} width="12" height="14" fill="#22A99A" {...thin} />
            <rect x={x + w - 22} y={top + 28} width="12" height="14" fill="#22A99A" {...thin} />
            <rect x={x + w / 2 - 7} y={130} width="14" height="20" fill="#6B4029" {...thin} />
          </g>
        );
      })}
      <rect y="150" width="320" height="50" fill="#8FD3C9" />
      <path d="M0 150H320" {...ink} />
      <path d="M30 168h26M240 176h30M140 194h20" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7" />

      {/* Boat */}
      <g className="pc-bob">
        <path d="M112 176Q160 194 212 176L204 170H120Z" fill="#A0643F" {...ink} />
        <path d="M140 170Q160 150 182 170" fill="#E2B979" {...ink} />
        <path d="M196 170v-16" {...thin} />
        <ellipse cx="196" cy="150" rx="5" ry="6.5" fill="#EE6A5A" {...thin} />
      </g>

      {/* Lantern string */}
      <path d={`M0 ${curve(0)}Q160 ${curve(160) * 2 - (curve(0) + curve(320)) / 2} 320 ${curve(320)}`} {...thin} fill="none" />
      {lanterns.map((x, i) => {
        const y = curve(x);
        return (
          <g key={x} className="pc-lantern" style={{ transformOrigin: `${x}px ${y}px`, "--i": i } as React.CSSProperties}>
            <path d={`M${x} ${y}v6`} {...thin} />
            <ellipse cx={x} cy={y + 18} rx="9" ry="12" fill={colors[i % colors.length]} {...ink} />
            <path d={`M${x} ${y + 6}v24M${x - 5} ${y + 8}q-3 10 0 20M${x + 5} ${y + 8}q3 10 0 20`} stroke={INK} strokeWidth="1" fill="none" opacity=".5" />
            <rect x={x - 4} y={y + 4} width="8" height="3" fill={INK} />
            <rect x={x - 4} y={y + 29} width="8" height="3" fill={INK} />
          </g>
        );
      })}
    </>
  );
}

const scenes: Record<string, () => React.ReactElement> = {
  kyoto: Kyoto,
  oaxaca: Oaxaca,
  amalfi: Amalfi,
  marrakech: Marrakech,
  kerala: Kerala,
  cusco: Cusco,
  crete: Crete,
  hoian: HoiAn,
};

export function Postcard({ d }: { d: Destination }) {
  const Scene = scenes[d.id] ?? Kyoto;
  return (
    <figure className="postcard" style={{ "--accent": d.color } as React.CSSProperties}>
      <div className="postcard-scene">
        <svg viewBox="0 0 320 200" role="img" aria-label={`Illustrated postcard of ${d.city}, ${d.country}`}>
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

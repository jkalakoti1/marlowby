"use client";

import { useEffect, useRef } from "react";
import { hub, type Destination } from "@/lib/data";
import { Cloud } from "./Cloud";
import { Mascot } from "./art/Mascot";

/* --------------------------------------------------------------------------
   Geography: simplified outlines in [longitude, latitude], drawn with an
   Albers equal-area conic projection (the usual projection for U.S. maps).
   -------------------------------------------------------------------------- */

type LonLat = [number, number];

const US: LonLat[] = [
  [-124.7, 48.4], [-123.2, 48.2], [-122.8, 49.0], [-95.15, 49.0], [-95.15, 49.38], [-94.8, 49.32],
  [-94.6, 48.7], [-93.0, 48.6], [-91.4, 48.05], [-90.0, 48.1], [-89.6, 48.0], [-88.4, 48.3],
  [-84.8, 46.9], [-84.4, 46.5], [-83.6, 46.1], [-82.4, 45.3], [-82.1, 43.6], [-82.4, 43.0],
  [-82.5, 42.6], [-83.1, 42.1], [-82.4, 41.7], [-81.2, 42.2], [-80.0, 42.4], [-78.9, 42.9],
  [-79.05, 43.25], [-78.0, 43.6], [-76.8, 43.6], [-76.2, 44.2], [-75.3, 44.85], [-74.7, 45.0],
  [-71.5, 45.0], [-71.08, 45.3], [-70.8, 45.4], [-70.3, 45.9], [-70.0, 46.7], [-69.2, 47.45],
  [-68.3, 47.35], [-67.8, 47.07], [-67.8, 45.7], [-67.4, 45.6], [-67.1, 45.1], [-67.0, 44.8],
  [-68.2, 44.3], [-69.8, 43.8], [-70.7, 43.1], [-70.8, 42.7], [-70.6, 42.65], [-71.0, 42.3],
  [-70.0, 42.05], [-69.95, 41.65], [-70.5, 41.55], [-71.4, 41.45], [-72.9, 41.25], [-73.7, 40.95],
  [-74.0, 40.6], [-74.0, 40.0], [-74.9, 38.95], [-75.1, 38.8], [-75.2, 38.0], [-75.9, 37.2],
  [-76.0, 36.9], [-75.9, 36.6], [-75.5, 35.3], [-76.5, 34.7], [-77.9, 33.9], [-79.2, 33.2],
  [-80.4, 32.4], [-81.2, 31.5], [-81.4, 30.4], [-80.6, 28.4], [-80.0, 26.7], [-80.4, 25.2],
  [-81.1, 25.1], [-81.8, 26.1], [-82.7, 27.6], [-82.8, 28.9], [-83.7, 29.9], [-84.4, 29.9],
  [-85.4, 29.7], [-86.5, 30.4], [-88.0, 30.4], [-89.6, 30.2], [-89.4, 29.2], [-90.2, 29.1],
  [-91.3, 29.3], [-92.3, 29.6], [-93.8, 29.7], [-94.8, 29.3], [-96.6, 28.3], [-97.2, 27.6],
  [-97.4, 26.0], [-97.1, 25.9], [-99.1, 26.4], [-99.5, 27.5], [-100.3, 28.3], [-101.4, 29.8],
  [-102.4, 29.8], [-103.1, 29.0], [-104.4, 29.6], [-104.9, 30.6], [-106.5, 31.8], [-108.2, 31.8],
  [-108.2, 31.3], [-111.1, 31.3], [-114.8, 32.5], [-117.1, 32.5], [-117.3, 33.2], [-118.4, 33.8],
  [-119.2, 34.2], [-120.6, 34.6], [-120.9, 35.4], [-121.9, 36.6], [-122.5, 37.5], [-123.0, 38.0],
  [-123.7, 38.9], [-123.8, 39.8], [-124.4, 40.4], [-124.1, 41.0], [-124.2, 42.0], [-124.5, 42.8],
  [-124.1, 44.0], [-123.9, 45.5], [-124.0, 46.3], [-124.1, 47.0], [-124.7, 48.0],
];

// Drawn on top of the land and clipped to it, so only the U.S. side of each lake shows.
const LAKES: LonLat[][] = [
  [[-92.1, 46.75], [-90.6, 46.6], [-88.4, 46.9], [-87.4, 46.5], [-86.0, 46.7], [-84.9, 46.8], [-84.6, 46.55], [-84.4, 47.6], [-86.0, 48.4], [-89.0, 48.9], [-90.6, 47.6]],
  [[-87.53, 41.7], [-87.8, 42.4], [-87.85, 43.2], [-87.6, 44.2], [-87.3, 44.9], [-86.9, 45.6], [-85.6, 45.95], [-85.0, 45.75], [-85.4, 45.1], [-86.2, 44.6], [-86.4, 43.6], [-86.3, 42.7], [-86.6, 42.0], [-87.1, 41.65]],
  [[-84.7, 45.85], [-83.6, 46.0], [-81.5, 45.9], [-81.0, 44.5], [-82.0, 43.3], [-82.45, 43.0], [-82.7, 43.6], [-83.4, 43.9], [-83.9, 43.95], [-83.4, 44.3], [-83.3, 45.0], [-84.1, 45.6]],
  [[-83.45, 41.75], [-82.7, 41.45], [-81.6, 41.5], [-80.5, 41.95], [-79.0, 42.8], [-79.3, 42.95], [-80.5, 42.65], [-82.0, 42.15], [-83.1, 42.05]],
  [[-79.8, 43.3], [-78.0, 43.35], [-76.5, 43.45], [-76.2, 44.1], [-77.5, 44.1], [-79.5, 43.65]],
];

const HAWAII: LonLat[][] = [
  [[-159.75, 22.15], [-159.4, 22.23], [-159.3, 21.95], [-159.6, 21.88]],
  [[-158.28, 21.58], [-157.95, 21.7], [-157.65, 21.3], [-158.1, 21.29]],
  [[-157.3, 21.2], [-156.72, 21.16], [-156.75, 21.05], [-157.25, 21.1]],
  [[-156.7, 20.95], [-156.3, 20.95], [-156.0, 20.75], [-156.4, 20.58], [-156.7, 20.8]],
  [[-155.88, 20.27], [-155.0, 19.85], [-154.8, 19.5], [-155.6, 18.92], [-155.95, 19.1], [-156.05, 19.75]],
];

const RAD = Math.PI / 180;
const P1 = 29.5 * RAD;
const P2 = 45.5 * RAD;
const P0 = 37.5 * RAD;
const L0 = -96 * RAD;
const N = (Math.sin(P1) + Math.sin(P2)) / 2;
const C = Math.cos(P1) ** 2 + 2 * N * Math.sin(P1);
const RHO0 = Math.sqrt(C - 2 * N * Math.sin(P0)) / N;

function albers([lon, lat]: LonLat): [number, number] {
  const rho = Math.sqrt(C - 2 * N * Math.sin(lat * RAD)) / N;
  const theta = N * (lon * RAD - L0);
  return [rho * Math.sin(theta), -(RHO0 - rho * Math.cos(theta))];
}

const W = 1000;
const PAD = 26;
const raw = US.map(albers);
const minX = Math.min(...raw.map((p) => p[0]));
const maxX = Math.max(...raw.map((p) => p[0]));
const minY = Math.min(...raw.map((p) => p[1]));
const maxY = Math.max(...raw.map((p) => p[1]));
const SCALE = (W - PAD * 2) / (maxX - minX);
const H = Math.round((maxY - minY) * SCALE + PAD * 2);

const project = (p: LonLat): [number, number] => {
  const [x, y] = albers(p);
  return [PAD + (x - minX) * SCALE, PAD + (y - minY) * SCALE];
};

// Hawaii inset sits in the open space below California, as on most U.S. maps.
const HK = 21;
const HX = 110;
const HY = H - 96;
const projectHawaii = ([lon, lat]: LonLat): [number, number] => [HX + (lon + 160.3) * HK, HY + (22.4 - lat) * HK * 1.07];

const pathOf = (pts: [number, number][]) =>
  pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("") + "Z";

const LAND = pathOf(US.map(project));
const LAKE_PATHS = LAKES.map((l) => pathOf(l.map(project)));
const HAWAII_PATHS = HAWAII.map((l) => pathOf(l.map(projectHawaii)));

// Faint graticule for a cartographic feel.
const GRID: string[] = [
  ...[30, 35, 40, 45].map((lat) => {
    const pts: [number, number][] = [];
    for (let lon = -125; lon <= -66; lon += 2) pts.push(project([lon, lat]));
    return pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
  }),
  ...[-120, -110, -100, -90, -80, -70].map((lon) => {
    const a = project([lon, 24]);
    const b = project([lon, 50]);
    return `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
  }),
];

const ABBR: Record<string, string> = {
  "New York": "NY",
  Washington: "WA",
  Tennessee: "TN",
  Hawaii: "HI",
  Massachusetts: "MA",
  Texas: "TX",
  Nevada: "NV",
  Louisiana: "LA",
};

const pointFor = (d: Destination): [number, number] =>
  d.state === "Hawaii" ? projectHawaii([d.lon, d.lat]) : project([d.lon, d.lat]);

const HQ = project([hub.lon, hub.lat]);

/** Quadratic arc between two points, lifted upward like a flight path. */
function arc(a: [number, number], b: [number, number]) {
  const dist = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const c: [number, number] = [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - dist * 0.28 - 12];
  return { c, d: `M${a[0].toFixed(1)} ${a[1].toFixed(1)}Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}` };
}

// Rounded so the server-rendered HTML and the browser agree exactly (avoids a hydration mismatch).
const pct = (x: number, y: number) => ({ left: `${((x / W) * 100).toFixed(3)}%`, top: `${((y / H) * 100).toFixed(3)}%` });

export function RouteMap({
  destinations,
  activeId,
  onSelect,
}: {
  destinations: Destination[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const pilot = useRef<HTMLDivElement>(null);
  const flipper = useRef<HTMLDivElement>(null);
  const trail = useRef<SVGPathElement>(null);
  const pos = useRef<[number, number] | null>(null);

  const active = destinations.find((d) => d.id === activeId) ?? destinations[0];
  const activePt = pointFor(active);
  // The pilot's position is owned by the flight animation; React only sets where it starts.
  const startStyle = useRef(pct(activePt[0], activePt[1]));

  // Fly the mascot from wherever it is to the selected city.
  useEffect(() => {
    const el = pilot.current;
    const flip = flipper.current;
    const line = trail.current;
    if (!el || !flip || !line) return;
    const to = pointFor(destinations.find((d) => d.id === activeId) ?? destinations[0]);
    const place = ([x, y]: [number, number]) => {
      const p = pct(x, y);
      el.style.left = p.left;
      el.style.top = p.top;
    };
    const from = pos.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!from || reduce || (from[0] === to[0] && from[1] === to[1])) {
      pos.current = to;
      place(to);
      return;
    }
    const { c, d } = arc(from, to);
    line.setAttribute("d", d);
    line.style.transition = "none";
    line.style.opacity = "1";
    line.style.strokeDashoffset = "1";
    flip.style.transform = to[0] < from[0] ? "scaleX(-1)" : "none";
    const start = performance.now();
    const dur = 1500;
    let raf = 0;
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const e = ease(t);
      const u = 1 - e;
      const p: [number, number] = [
        u * u * from[0] + 2 * u * e * c[0] + e * e * to[0],
        u * u * from[1] + 2 * u * e * c[1] + e * e * to[1],
      ];
      pos.current = p;
      place(p);
      line.style.strokeDashoffset = String(1 - e);
      if (t < 1) raf = requestAnimationFrame(tick);
      else {
        line.style.transition = "opacity 1.2s ease 0.4s";
        line.style.opacity = "0";
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [activeId, destinations]);

  // Gentle 3D tilt toward the pointer.
  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = stage.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
  };
  const untilt = () => {
    stage.current?.style.setProperty("--rx", "0deg");
    stage.current?.style.setProperty("--ry", "0deg");
  };

  const spoke = arc(HQ, activePt).d;

  return (
    <div className="route-map" onPointerMove={tilt} onPointerLeave={untilt}>
      <div ref={stage} className="route-stage" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg className="route-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Map of the United States showing Marlowby's eight launch cities.">
          <defs>
            <clipPath id="route-land">
              <path d={LAND} />
            </clipPath>
          </defs>
          <g className="route-grid">
            {GRID.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
          <path d={LAND} className="route-land-shadow" transform="translate(0 10)" />
          <path d={LAND} className="route-land" />
          <g clipPath="url(#route-land)">
            {LAKE_PATHS.map((d, i) => (
              <path key={i} d={d} className="route-lake" />
            ))}
          </g>
          <path d={LAND} className="route-land-edge" />

          <g className="route-inset">
            <rect x={HX - 26} y={HY - 26} width={150} height={112} rx="14" />
            <text x={HX - 12} y={HY - 8}>
              Hawaii
            </text>
            {HAWAII_PATHS.map((d, i) => (
              <path key={i} d={d} className="route-island" />
            ))}
          </g>

          <g className="route-spokes">
            {destinations.map((d) => (
              <path key={d.id} d={arc(HQ, pointFor(d)).d} />
            ))}
          </g>
          <path key={active.id} d={spoke} pathLength={1} className="route-spoke-active" style={{ stroke: active.color }} />
          <path ref={trail} pathLength={1} className="route-trail" />

          <g className="route-hq" transform={`translate(${HQ[0].toFixed(1)} ${HQ[1].toFixed(1)})`}>
            <circle r="13" />
            <path d="M0-7l2 4.6 5 .5-3.8 3.3 1.1 4.9L0 2.8l-4.3 2.5 1.1-4.9L-7-1.9l5-.5Z" />
            <text y="28">Marlowby HQ</text>
          </g>
        </svg>

        <div className="route-clouds" aria-hidden="true">
          <Cloud variant="a" className="route-cloud route-cloud-1" />
          <Cloud variant="b" className="route-cloud route-cloud-2" />
          <Cloud variant="c" className="route-cloud route-cloud-3" />
        </div>

        {destinations.map((d) => {
          const [x, y] = pointFor(d);
          const on = d.id === activeId;
          return (
            <button
              key={d.id}
              type="button"
              className={`route-pin${on ? " is-active" : ""}`}
              style={{ ...pct(x, y), "--accent": d.color } as React.CSSProperties}
              aria-label={`${d.city}, ${d.state}: Box ${String(d.number).padStart(3, "0")}, ${d.box}`}
              aria-pressed={on}
              onClick={() => onSelect(d.id)}
            >
              <span className="route-pin-dot" />
              <span className="route-pin-label">
                {on ? `${d.city}, ${ABBR[d.state] ?? d.state}` : d.code}
              </span>
            </button>
          );
        })}

        <div ref={pilot} className="route-pilot" style={startStyle.current} aria-hidden="true">
          <div ref={flipper} className="route-pilot-flip">
            <Mascot mood="fly" />
          </div>
        </div>
      </div>
    </div>
  );
}

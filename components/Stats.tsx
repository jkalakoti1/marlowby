"use client";

import { useEffect, useRef, useState } from "react";
import { TrendingUp } from "lucide-react";
import { growth, stats } from "@/lib/data";

const fmt = (n: number, decimals: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

function CountUp({ value, decimals, suffix }: { value: number; decimals: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  // Server HTML shows the real figure; it only resets to zero if it is still below the fold.
  const [n, setN] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1900;
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
          setN(value * eased);
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className="stat-value">
      {fmt(n, decimals)}
      <span className="stat-suffix">{suffix}</span>
    </span>
  );
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const W = 600;
const H = 220;
const PAD = { l: 10, r: 10, t: 24, b: 30 };
const MIN = 0;
const MAX = 14;

const pts = growth.map((v, i) => ({
  x: PAD.l + (i * (W - PAD.l - PAD.r)) / (growth.length - 1),
  y: PAD.t + (1 - (v - MIN) / (MAX - MIN)) * (H - PAD.t - PAD.b),
  v,
}));

/** Catmull-Rom spline through the points, written as cubic Béziers. */
function smooth(p: { x: number; y: number }[]) {
  let d = `M${p[0].x},${p[0].y}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
  }
  return d;
}

const line = smooth(pts);
const area = `${line} L${pts[pts.length - 1].x},${H - PAD.b} L${pts[0].x},${H - PAD.b} Z`;

function GrowthChart() {
  const [hover, setHover] = useState<number | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const shown = hover ?? pts.length - 1;
  const p = pts[shown];

  function move(e: React.PointerEvent<SVGSVGElement>) {
    const el = svg.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * W;
    let best = 0;
    for (let i = 1; i < pts.length; i++) if (Math.abs(pts[i].x - x) < Math.abs(pts[best].x - x)) best = i;
    setHover(best);
  }

  return (
    <div className="chart-card" data-reveal style={{ "--d": 2 } as React.CSSProperties}>
      <div className="chart-head">
        <div>
          <p className="chart-label">Waitlist sign-ups, running total</p>
          <p className="chart-value">
            {p.v.toFixed(1)}k <span>{MONTHS[shown]} 2026</span>
          </p>
        </div>
        <span className="chart-badge">
          <TrendingUp size={14} aria-hidden="true" /> Growing every month
        </span>
      </div>
      <svg
        ref={svg}
        className="chart"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Waitlist sign-ups in 2026, growing from ${growth[0]} thousand in January to ${growth[growth.length - 1]} thousand in December.`}
        onPointerMove={move}
        onPointerLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id="chart-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4C8DFF" stopOpacity=".22" />
            <stop offset="1" stopColor="#4C8DFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((i) => {
          const y = PAD.t + (i * (H - PAD.t - PAD.b)) / 3;
          return <line key={i} x1={PAD.l} x2={W - PAD.r} y1={y} y2={y} className="chart-grid" />;
        })}
        <path d={area} fill="url(#chart-area)" className="chart-area" />
        <path d={line} pathLength={1} className="chart-line" />
        <line x1={p.x} x2={p.x} y1={PAD.t - 8} y2={H - PAD.b} className="chart-guide" />
        <circle cx={p.x} cy={p.y} r={9} className="chart-halo" />
        <circle cx={p.x} cy={p.y} r={4.5} className="chart-dot" />
        {MONTHS.map((m, i) => (
          <text key={m} x={pts[i].x} y={H - 8} className={`chart-month${i === shown ? " is-on" : ""}`} textAnchor="middle">
            {m[0]}
          </text>
        ))}
      </svg>
    </div>
  );
}

export function Stats() {
  return (
    <section className="section stats" aria-labelledby="stats-title">
      <div className="container">
        <div className="section-head section-head-split" data-reveal>
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              By the numbers
            </span>
            <h2 id="stats-title" className="h2">
              A community, <em className="serif">before day one</em>.
            </h2>
          </div>
          <p className="lead">
            We haven&apos;t shipped a single box yet, and thousands of explorers and over a hundred local businesses have
            already signed up.
          </p>
        </div>

        <div className="stats-grid">
          {stats.map((s, i) => (
            <div key={s.label} className="stat-card" data-reveal style={{ "--d": i } as React.CSSProperties}>
              <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
              <p className="stat-label">{s.label}</p>
            </div>
          ))}
          <GrowthChart />
        </div>
        <p className="fineprint" data-reveal>
          Pre-launch figures are fictional, for illustration.
        </p>
      </div>
    </section>
  );
}

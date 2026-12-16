"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, CalendarDays, Plane, Store } from "lucide-react";
import { destinations } from "@/lib/data";
import { Cloud, type CloudVariant } from "./Cloud";
import { RouteMap } from "./RouteMap";
import { LogoMark } from "./Logo";
import { MagneticLink } from "./Magnetic";
import { CurlyArrow, Sparkle, Squiggle } from "./art/Doodles";

const CYCLE_MS = 4600;
/** After the visitor picks a destination, wait this long before touring on. */
const HOLD_MS = 12000;

type SkyCloud = { v: CloudVariant; top: number; w: number; dur: number; delay: number; o: number };

const backClouds: SkyCloud[] = [
  { v: "b", top: 9, w: 150, dur: 110, delay: -20, o: 0.75 },
  { v: "a", top: 22, w: 210, dur: 140, delay: -95, o: 0.65 },
  { v: "c", top: 4, w: 260, dur: 160, delay: -60, o: 0.6 },
  { v: "b", top: 34, w: 120, dur: 120, delay: -10, o: 0.55 },
];

const midClouds: SkyCloud[] = [
  { v: "a", top: 14, w: 320, dur: 85, delay: -30, o: 0.95 },
  { v: "c", top: 44, w: 380, dur: 100, delay: -75, o: 0.9 },
  { v: "b", top: 60, w: 240, dur: 75, delay: -5, o: 0.9 },
];

const bankClouds: { v: CloudVariant; left: number; w: number; bottom: number; d: number }[] = [
  { v: "c", left: -8, w: 520, bottom: -70, d: 0 },
  { v: "a", left: 22, w: 460, bottom: -90, d: 1.4 },
  { v: "c", left: 46, w: 560, bottom: -80, d: 0.6 },
  { v: "a", left: 74, w: 480, bottom: -95, d: 2.1 },
  { v: "b", left: 12, w: 300, bottom: -40, d: 1 },
  { v: "b", left: 62, w: 320, bottom: -50, d: 2.6 },
];

/** Inline style for a drifting cloud; --rm-x is its resting spot when motion is reduced. */
function driftStyle(c: SkyCloud): React.CSSProperties {
  const progress = ((-c.delay % c.dur) + c.dur) % c.dur / c.dur;
  return {
    top: `${c.top}%`,
    animationDuration: `${c.dur}s`,
    animationDelay: `${c.delay}s`,
    opacity: c.o,
    "--rm-x": `${(-30 + 140 * progress).toFixed(1)}vw`,
  } as React.CSSProperties;
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(0);
  const [tick, setTick] = useState(0);
  const d = destinations[index];

  // Tour the destinations; a pick holds the current one for a while before moving on.
  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(
      () => {
        if (document.hidden) {
          setTick((n) => n + 1);
          return;
        }
        setHeld(0);
        setIndex((i) => (i + 1) % destinations.length);
      },
      held ? HOLD_MS : CYCLE_MS,
    );
    return () => window.clearTimeout(t);
  }, [index, paused, held, tick]);

  const pick = useCallback((i: number) => {
    setIndex(i);
    setHeld((n) => n + 1);
  }, []);
  const pickId = useCallback((id: string) => pick(destinations.findIndex((x) => x.id === id)), [pick]);

  // Pointer and scroll parallax, written straight to CSS variables.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let mx = 0;
    let my = 0;
    const flush = () => {
      raf = 0;
      el.style.setProperty("--mx", mx.toFixed(3));
      el.style.setProperty("--my", my.toFixed(3));
      el.style.setProperty("--sy", Math.min(window.scrollY, 1200).toFixed(0));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(flush);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width) * 2 - 1;
      my = ((e.clientY - r.top) / r.height) * 2 - 1;
      queue();
    };
    el.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", queue);
    };
  }, []);

  // 3D tilt on the boarding pass.
  const passWrap = useRef<HTMLDivElement>(null);
  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = passWrap.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 12).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
  };
  const untilt = () => {
    const el = passWrap.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <section id="top" ref={ref} className="hero">
      <div className="hero-sky" aria-hidden="true">
        <div className="sun" />
        <div className="sky-layer layer-back">
          {backClouds.map((c, i) => (
            <div
              key={i}
              className="drift"
              style={driftStyle(c)}
            >
              <Cloud variant={c.v} style={{ width: c.w }} />
            </div>
          ))}
        </div>

        <svg className="flight-path" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <path
            id="hero-route"
            d="M-160 780C220 720 430 430 760 440s520-210 860-330"
            fill="none"
            stroke="rgba(47,111,235,.28)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="1 12"
          />
          <g className="hero-plane">
            <g transform="rotate(90) scale(2.6)">
              <path
                d="M0-7c1 0 1.4 1.5 1.4 3v3L7 2.5V4L1.4 2.4l-.2 2.8L3 6.6v1L0 6.8l-3 .8v-1l1.8-1.4-.2-2.8L-7 4V2.5L-1.4-1v-3C-1.4-5.5-1-7 0-7Z"
                fill="#2F6FEB"
              />
            </g>
            <animateMotion
              dur="22s"
              repeatCount="indefinite"
              rotate="auto"
              path="M-160 780C220 720 430 430 760 440s520-210 860-330"
            />
          </g>
        </svg>

        <div className="sky-layer layer-mid">
          {midClouds.map((c, i) => (
            <div
              key={i}
              className="drift"
              style={driftStyle(c)}
            >
              <Cloud variant={c.v} style={{ width: c.w }} />
            </div>
          ))}
        </div>
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <a className="hero-badge rise" style={{ "--d": 0 } as React.CSSProperties} href="#destinations">
            <span className="live-dot" aria-hidden="true" />
            <span className="hero-badge-label">Launching May 2027</span>
            <span className="hero-badge-sep" aria-hidden="true" />
            <span className="hero-badge-city">
              <span className="hero-badge-box">Box {String(d.number).padStart(3, "0")} · </span>
              {d.city}
            </span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>

          <h1 className="h1">
            <span className="h1-line rise" style={{ "--d": 1 } as React.CSSProperties}>
              Explore your{" "}
              <span className="doodle-under">
                city
                <Squiggle color="#7FB2FF" />
              </span>
              ,
            </span>
            <span className="h1-line rise" style={{ "--d": 2 } as React.CSSProperties}>
              one box at a time.
            </span>
          </h1>

          <p className="hero-next rise" style={{ "--d": 3 } as React.CSSProperties}>
            <span className="hero-next-label">Next stop</span>
            <span className="sr-only">: a new U.S. city every month.</span>
            <span className="rotator" aria-hidden="true">
              {destinations.map((dest, i) => {
                const prev = (index - 1 + destinations.length) % destinations.length;
                const state = i === index ? "is-active" : i === prev ? "is-leaving" : "";
                return (
                  <span key={dest.id} className={`rotator-word ${state}`} style={{ color: dest.color }}>
                    {Array.from(`${dest.city}.`).map((ch, c) => (
                      <span key={c} className="rotator-char" style={{ "--c": c } as React.CSSProperties}>
                        {ch === " " ? "\u00a0" : ch}
                      </span>
                    ))}
                  </span>
                );
              })}
            </span>
          </p>

          <p className="hero-lead rise" style={{ "--d": 4 } as React.CSSProperties}>
            Marlowby is a monthly subscription box that celebrates the best local products, small businesses and
            cultural experiences from a different U.S. city every month. Our first box ships in May 2027.
          </p>

          <div className="hero-ctas rise" style={{ "--d": 5 } as React.CSSProperties}>
            <MagneticLink href="#plans" className="btn btn-dark btn-lg">
              Choose your plan <ArrowRight size={18} aria-hidden="true" className="btn-arrow" />
            </MagneticLink>
            <a href="#destinations" className="btn btn-ghost btn-lg">
              <Plane size={18} aria-hidden="true" /> See the cities
            </a>
          </div>

          <div className="hero-proof rise" style={{ "--d": 6 } as React.CSSProperties}>
            <div className="avatars" aria-hidden="true">
              {["#F4B6C6", "#FFD39A", "#A9D0FF", "#B9E4C9"].map((c, i) => (
                <span key={c} style={{ background: c }}>
                  {["PN", "TW", "AO", "LM"][i]}
                </span>
              ))}
            </div>
            <p>
              Join <strong>12,400+ explorers</strong>
              <br />
              already on the waitlist
            </p>
          </div>
        </div>

        <div
          className="hero-visual rise"
          style={{ "--d": 3 } as React.CSSProperties}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
          }}
          onPointerDown={() => setHeld((n) => n + 1)}
        >
          <div className="hero-map">
            <RouteMap destinations={destinations} activeId={d.id} onSelect={pickId} />
            <div className="hero-note-wrap" aria-hidden="true">
              <p className="hero-note">
                tap a
                <br />
                city!
              </p>
              <CurlyArrow className="hero-note-arrow" />
              <Sparkle className="hero-spark hero-spark-1" />
            </div>
          </div>

          <div className="chip chip-rating" aria-hidden="true">
            <span className="chip-icon">
              <Store size={14} />
            </span>
            <span>
              <strong>120+</strong> local makers
            </span>
          </div>
          <div className="chip chip-time" aria-hidden="true">
            <span className="chip-icon">
              <CalendarDays size={15} />
            </span>
            <span>
              <strong>New city</strong> every month
            </span>
          </div>

          <div ref={passWrap} className="pass-wrap" onPointerMove={tilt} onPointerLeave={untilt}>
            <article className="pass" style={{ "--accent": d.color } as React.CSSProperties} aria-label={`Boarding pass for the ${d.box} box`}>
              <div className="pass-shine" aria-hidden="true" />
              <div className="pass-main">
                <div className="pass-head">
                  <LogoMark size={20} />
                  <span className="pass-brand">Marlowby Air</span>
                  <span className="pass-tag">Box {String(d.number).padStart(3, "0")}</span>
                </div>

                <div className="pass-route">
                  <div className="pass-port">
                    <span key={d.code} className="pass-code swap">
                      {d.code}
                    </span>
                    <span key={`${d.id}-c`} className="pass-city swap">
                      {d.city}
                    </span>
                  </div>
                  <div className="pass-line" aria-hidden="true">
                    <span className="pass-dash" />
                    <Plane className="pass-plane" size={16} />
                  </div>
                  <div className="pass-port pass-port-end">
                    <span className="pass-code">YOU</span>
                    <span className="pass-city">Front door</span>
                  </div>
                </div>

                <dl className="pass-meta">
                  <div>
                    <dt>Box</dt>
                    <dd key={`${d.id}-b`} className="swap">
                      {d.box}
                    </dd>
                  </div>
                  <div>
                    <dt>Ships</dt>
                    <dd key={`${d.id}-f`} className="swap">
                      {d.ships}
                    </dd>
                  </div>
                </dl>

                <div key={`${d.id}-s`} className={`pass-status${paused ? " is-paused" : ""}`} aria-hidden="true">
                  <div className="pass-track">
                    <span className="pass-fill" />
                  </div>
                  <ol>
                    {["Scouted", "Packed", "Shipped", "Delivered"].map((s, i) => (
                      <li key={s} style={{ "--s": i } as React.CSSProperties}>
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </article>
          </div>

        </div>
      </div>

      <div className="hero-bank" aria-hidden="true">
        {bankClouds.map((c, i) => (
          <div
            key={i}
            className="bank-cloud"
            style={{ left: `${c.left}%`, bottom: c.bottom, animationDelay: `${-c.d}s` }}
          >
            <Cloud variant={c.v} style={{ width: c.w }} />
          </div>
        ))}
      </div>
    </section>
  );
}

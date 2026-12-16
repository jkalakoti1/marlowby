"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { destinations } from "@/lib/data";
import { Icon } from "./Icon";
import { Postcard } from "./art/Postcards";

const AUTO_MS = 5200;
const mixLabels = [
  ["pantry", "Local food"],
  ["handmade", "Handmade"],
  ["culture", "Culture"],
] as const;

export function Destinations() {
  const [active, setActive] = useState(destinations[0].id);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const section = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const list = useRef<HTMLDivElement>(null);
  const index = destinations.findIndex((d) => d.id === active);
  const d = destinations[index];

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Gentle auto-tour until the visitor takes the controls.
  useEffect(() => {
    if (!auto || !inView) return;
    const t = window.setTimeout(() => {
      setActive(destinations[(index + 1) % destinations.length].id);
    }, AUTO_MS);
    return () => window.clearTimeout(t);
  }, [auto, inView, index]);

  // On narrow screens the tabs are a sideways-scrolling row: keep the selected one in view.
  useEffect(() => {
    const row = list.current;
    const tab = tabs.current[index];
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [index]);

  const pick = useCallback((id: string) => {
    setAuto(false);
    setActive(id);
  }, []);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = destinations.length;
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % n;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    pick(destinations[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <section id="destinations" ref={section} className="section destinations" aria-labelledby="dest-title">
      <div className="container">
        <div className="section-head section-head-split" data-reveal>
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              The 2027 launch route
            </span>
            <h2 id="dest-title" className="h2">
              Eight cities. Your first year of <em className="serif">boxes</em>.
            </h2>
          </div>
          <p className="lead">
            Pick a city to see what&apos;s in its box, meet the local businesses behind it, and see the mix of food,
            handmade goods and culture you&apos;ll unbox.
          </p>
        </div>

        <div className="dest-grid">
          <div ref={list} className="dest-list" role="tablist" aria-label="Launch cities" aria-orientation="vertical" data-reveal>
            {destinations.map((x, i) => {
              const on = x.id === active;
              return (
                <button
                  key={x.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  id={`tab-${x.id}`}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="dest-panel"
                  tabIndex={on ? 0 : -1}
                  className={`dest-tab${on ? " is-active" : ""}`}
                  style={{ "--accent": x.color } as React.CSSProperties}
                  onClick={() => pick(x.id)}
                  onKeyDown={(e) => onKey(e, i)}
                >
                  <span className="dest-code">{x.code}</span>
                  <span className="dest-name">
                    {x.city}
                    <small>{x.state}</small>
                  </span>
                  <span className="dest-time">{x.ships.replace(/ 2027$/, "")}</span>
                  {on && auto && inView && <span key={x.id} className="dest-timer" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          <div className="dest-visual" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
            <div key={d.id} className="postcard-swap">
              <Postcard d={d} />
            </div>
          </div>

          <div
            id="dest-panel"
            role="tabpanel"
            aria-labelledby={`tab-${d.id}`}
            className="dest-card"
            style={{ "--accent": d.color } as React.CSSProperties}
            data-reveal
          >
            <div key={d.id} className="dest-card-head swap">
              <p className="dest-card-kicker">
                {d.city}, {d.state}
              </p>
              <h3>{d.box}</h3>
              <p className="dest-card-tag">{d.tagline}</p>
            </div>

            <dl className="dest-facts">
              <div>
                <dt>Ships</dt>
                <dd>{d.ships.replace(/^(\w{3})\w*/, "$1")}</dd>
              </div>
              <div>
                <dt>Makers</dt>
                <dd>{d.makers}</dd>
              </div>
              <div>
                <dt>Box</dt>
                <dd>No. {String(d.number).padStart(3, "0")}</dd>
              </div>
            </dl>

            <ul className="dest-items" key={`${d.id}-items`}>
              {d.items.map((it, i) => (
                <li key={it.name} style={{ "--i": i } as React.CSSProperties}>
                  <span className="dest-item-icon">
                    <Icon name={it.icon} size={16} strokeWidth={1.8} />
                  </span>
                  {it.name}
                </li>
              ))}
              <li className="dest-experience" style={{ "--i": d.items.length } as React.CSSProperties}>
                <span className="dest-item-icon">
                  <Icon name={d.experience.icon} size={16} strokeWidth={1.8} />
                </span>
                <span>
                  {d.experience.name}
                  <small>Local experience</small>
                </span>
              </li>
            </ul>

            <div className="dest-makers">
              <p className="flavor-title">Meet the makers</p>
              <ul key={`${d.id}-makers`}>
                {d.businesses.map((b) => (
                  <li key={b.name}>
                    <strong>{b.name}</strong>
                    <span>{b.kind}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flavor">
              <p className="flavor-title">What&apos;s in the mix</p>
              {mixLabels.map(([k, label]) => (
                <div key={k} className="flavor-row">
                  <span>{label}</span>
                  <span
                    className="flavor-bar"
                    role="meter"
                    aria-label={`${label} share of the box`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={d.mix[k]}
                    aria-valuetext={`${d.mix[k]}%`}
                  >
                    <span style={{ width: `${d.mix[k]}%` }} />
                  </span>
                  <span className="flavor-num">{d.mix[k]}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

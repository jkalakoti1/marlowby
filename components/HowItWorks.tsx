"use client";

import { useEffect, useRef, useState } from "react";
import { Plane } from "lucide-react";
import { steps } from "@/lib/data";
import { Icon } from "./Icon";
import { StepArt } from "./art/Vignettes";

/** Four steps joined by a flight line; the plane advances as the section scrolls through view. */
export function HowItWorks() {
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.85 - r.top) / (vh * 0.55);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const reached = (i: number) => progress >= (i / (steps.length - 1)) * 0.96;

  return (
    <section id="how" className="section how" aria-labelledby="how-title">
      <div className="container">
        <div className="section-head center" data-reveal>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            How it works
          </span>
          <h2 id="how-title" className="h2">
            From the field to your <em className="serif">front door</em>.
          </h2>
          <p className="lead">
            No warehouses or months on a shelf. Just a straight line from the people who make it to the people who eat it.
          </p>
        </div>

        <div ref={track} className="how-track" style={{ "--p": progress } as React.CSSProperties}>
          <div className="how-line" aria-hidden="true">
            <span className="how-line-fill" />
            <span className="how-plane">
              <Plane size={18} />
            </span>
          </div>
          <ol className="how-steps">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className={`how-step${reached(i) ? " is-reached" : ""}`}
                data-reveal
                style={{ "--d": i } as React.CSSProperties}
              >
                <span className="how-icon">
                  <Icon name={s.icon} size={22} strokeWidth={1.7} />
                </span>
                <span className="how-art">
                  <StepArt index={i} />
                </span>
                <span className="how-num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

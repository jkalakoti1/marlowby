"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/data";
import { Mascot } from "./art/Mascot";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <div className="section-head" data-reveal>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            FAQ
          </span>
          <h2 id="faq-title" className="h2">
            Questions before <em className="serif">take-off</em>?
          </h2>
          <p className="lead">
            Everything you need to know about how we source, fly and deliver. Still curious? Our crew replies within a day.
          </p>
          <div className="faq-mascot" aria-hidden="true">
            <Mascot mood="happy" />
            <p className="doodle-note">ask me anything!</p>
          </div>
        </div>

        <div className="faq-list" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
          {faqs.map((f, i) => {
            const on = open === i;
            const bid = `${base}-q${i}`;
            const pid = `${base}-a${i}`;
            return (
              <div key={f.q} className={`faq-item${on ? " is-open" : ""}`}>
                <h3>
                  <button
                    id={bid}
                    type="button"
                    aria-expanded={on}
                    aria-controls={pid}
                    onClick={() => setOpen(on ? null : i)}
                  >
                    <span>{f.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      <Plus size={18} />
                    </span>
                  </button>
                </h3>
                <div id={pid} role="region" aria-labelledby={bid} className="faq-panel" inert={!on}>
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

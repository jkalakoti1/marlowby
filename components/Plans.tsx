"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Gift, Sparkles } from "lucide-react";
import { billing, plans, preferences, type BillingId, type PlanId } from "@/lib/data";

export type PlanSelection = {
  plan: string;
  billing: string;
  perBox: number;
  preferences: string[];
  gift: boolean;
};

export const PLAN_EVENT = "marlowby:plan";

const perBox = (price: number, discount: number) => Math.round(price * (1 - discount));

/** Number that eases between values instead of jumping. */
function Tween({ value, prefix = "" }: { value: number; prefix?: string }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      from.current = value;
      setShown(value);
      return;
    }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 550);
      const e = 1 - Math.pow(1 - p, 3);
      const v = a + (value - a) * e;
      from.current = v;
      setShown(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return (
    <>
      {prefix}
      {Math.round(shown).toLocaleString("en-US")}
    </>
  );
}

export function Plans() {
  const [planId, setPlanId] = useState<PlanId>("explorer");
  const [billId, setBillId] = useState<BillingId>("sixmonth");
  const [prefs, setPrefs] = useState<string[]>([]);
  const [gift, setGift] = useState(false);
  const [sent, setSent] = useState(false);

  const plan = plans.find((p) => p.id === planId)!;
  const bill = billing.find((b) => b.id === billId)!;
  const billIndex = billing.findIndex((b) => b.id === billId);
  const price = perBox(plan.price, bill.discount);
  const total = price * bill.months;
  const saved = (plan.price - price) * bill.months;

  const togglePref = (p: string) => setPrefs((cur) => (cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p]));

  const reserve = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const detail: PlanSelection = { plan: plan.name, billing: bill.label, perBox: price, preferences: prefs, gift };
    window.dispatchEvent(new CustomEvent<PlanSelection>(PLAN_EVENT, { detail }));
    setSent(true);
    window.setTimeout(() => setSent(false), 2400);
    const target = document.getElementById("join");
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      window.setTimeout(() => document.getElementById("join-email")?.focus({ preventScroll: true }), 700);
    }
  };

  return (
    <section id="plans" className="section plans" aria-labelledby="plans-title">
      <div className="container">
        <div className="section-head center" data-reveal>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Plans
          </span>
          <h2 id="plans-title" className="h2">
            Choose your <em className="serif">cabin</em>.
          </h2>
          <p className="lead">Every plan flies a new country each month. Skip, pause or cancel in two taps.</p>
        </div>

        <fieldset className="billing" data-reveal>
          <legend className="sr-only">Billing frequency</legend>
          <span
            className="billing-pill"
            aria-hidden="true"
            style={{ transform: `translateX(${billIndex * 100}%)` }}
          />
          {billing.map((b) => (
            <label key={b.id} className={`billing-option${b.id === billId ? " is-on" : ""}`}>
              <input
                type="radio"
                name="billing"
                value={b.id}
                checked={b.id === billId}
                onChange={() => setBillId(b.id)}
                className="sr-only"
              />
              {b.label}
              {b.discount > 0 && <span className="billing-save">−{Math.round(b.discount * 100)}%</span>}
            </label>
          ))}
        </fieldset>

        <fieldset className="plan-grid">
          <legend className="sr-only">Box size</legend>
          {plans.map((p, i) => {
            const on = p.id === planId;
            return (
              <label
                key={p.id}
                className={`plan-card${on ? " is-on" : ""}${p.popular ? " is-popular" : ""}`}
                data-reveal
                style={{ "--d": i } as React.CSSProperties}
              >
                <input
                  type="radio"
                  name="plan"
                  value={p.id}
                  checked={on}
                  onChange={() => setPlanId(p.id)}
                  className="sr-only"
                />
                {p.popular && (
                  <span className="plan-flag">
                    <Sparkles size={12} aria-hidden="true" /> Most popular
                  </span>
                )}
                <span className="plan-top">
                  <span className="plan-name">{p.name}</span>
                  <span className="plan-radio" aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                </span>
                <span className="plan-blurb">{p.blurb}</span>
                <span className="plan-price">
                  <span className="plan-amount">
                    <Tween value={perBox(p.price, bill.discount)} prefix="$" />
                  </span>
                  <span className="plan-per">/ box</span>
                  {bill.discount > 0 && <s className="plan-was">${p.price}</s>}
                </span>
                <ul className="plan-features">
                  {p.features.map((f) => (
                    <li key={f}>
                      <Check size={15} strokeWidth={2.4} aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </label>
            );
          })}
        </fieldset>

        <div className="plan-builder" data-reveal>
          <div className="plan-prefs">
            <p className="plan-builder-title" id="prefs-title">
              Tune your box <span>optional</span>
            </p>
            <div className="chips" role="group" aria-labelledby="prefs-title">
              {preferences.map((p) => {
                const on = prefs.includes(p);
                return (
                  <button
                    key={p}
                    type="button"
                    className={`pref-chip${on ? " is-on" : ""}`}
                    aria-pressed={on}
                    onClick={() => togglePref(p)}
                  >
                    <span className="pref-check" aria-hidden="true">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {p}
                  </button>
                );
              })}
            </div>
            <label className="switch">
              <input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} />
              <span className="switch-track" aria-hidden="true">
                <span className="switch-thumb" />
              </span>
              <Gift size={16} aria-hidden="true" /> Send it as a gift, with a handwritten note
            </label>
          </div>

          <div className="plan-summary" aria-live="polite">
            <p className="summary-line">
              <span>
                {plan.name} · {bill.label}
              </span>
              <span>{plan.goods}</span>
            </p>
            <p className="summary-total">
              <span className="summary-big">
                <Tween value={total} prefix="$" />
              </span>
              <span className="summary-per">
                {bill.months === 1 ? "billed monthly" : `billed every ${bill.months} months`}
              </span>
            </p>
            <p className={`summary-save${saved > 0 ? " is-on" : ""}`}>
              {saved > 0 ? `You save $${saved} vs. monthly` : "Switch to 6 months or annual to save up to 20%"}
            </p>
            <a href="#join" className="btn btn-dark btn-lg btn-block" onClick={reserve}>
              {sent ? (
                <>
                  <Check size={18} aria-hidden="true" /> Seat held
                </>
              ) : (
                <>
                  Reserve my seat <ArrowRight size={18} aria-hidden="true" className="btn-arrow" />
                </>
              )}
            </a>
            <p className="summary-note">Demo only: no payment is taken.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

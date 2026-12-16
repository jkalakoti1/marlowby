"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Gift } from "lucide-react";
import { Cloud } from "./Cloud";
import { Mascot } from "./art/Mascot";
import { PLAN_EVENT, type PlanSelection } from "./Plans";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Join() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [pick, setPick] = useState<PlanSelection | null>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const on = (e: Event) => setPick((e as CustomEvent<PlanSelection>).detail);
    window.addEventListener(PLAN_EVENT, on);
    return () => window.removeEventListener(PLAN_EVENT, on);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = email.trim();
    if (!EMAIL.test(v) || v.length > 254) {
      setError("Enter an email like name@example.com.");
      input.current?.focus();
      return;
    }
    setError("");
    setDone(true);
  };

  return (
    <section id="join" className="join" aria-labelledby="join-title">
      <div className="join-sky" aria-hidden="true">
        <Cloud variant="c" className="join-cloud join-cloud-1" />
        <Cloud variant="a" className="join-cloud join-cloud-2" />
        <Cloud variant="b" className="join-cloud join-cloud-3" />
        <Cloud variant="a" className="join-cloud join-cloud-4" />
        <div className="join-plane">
          <Mascot mood="fly" />
        </div>
      </div>

      <div className="container join-inner" data-reveal>
        <span className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Final boarding call
        </span>
        <h2 id="join-title" className="h2">
          Your next city is <em className="serif">waiting</em>.
        </h2>

        {pick && !done && (
          <p className="join-pick">
            <Check size={15} aria-hidden="true" /> {pick.plan} · {pick.billing} · ${pick.perBox}/box
            {pick.preferences.length > 0 && <> · {pick.preferences.join(", ")}</>}
            {pick.gift && (
              <>
                {" "}
                · <Gift size={14} aria-hidden="true" /> gift
              </>
            )}
          </p>
        )}

        {done ? (
          <div className="join-done" role="status">
            <span className="join-check" aria-hidden="true">
              <Mascot mood="happy" />
            </span>
            <div>
              <p className="join-done-title">You&apos;re on the manifest.</p>
              <p>
                We&apos;ll email <strong>{email.trim()}</strong> before Box 001 ships in May 2027. (Demo: nothing was sent.)
              </p>
            </div>
          </div>
        ) : (
          <form className="join-form" onSubmit={submit} noValidate>
            <label htmlFor="join-email" className="sr-only">
              Email address
            </label>
            <input
              ref={input}
              id="join-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              maxLength={254}
              aria-invalid={!!error}
              aria-describedby={error ? "join-error" : "join-help"}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
            />
            <button type="submit" className="btn btn-dark">
              Join the waitlist <ArrowRight size={18} aria-hidden="true" className="btn-arrow" />
            </button>
          </form>
        )}
        {!done && (
          <p id={error ? "join-error" : "join-help"} className={error ? "join-error" : "join-help"} role={error ? "alert" : undefined}>
            {error || "Waitlist members get their first box free. Skip or cancel anytime. Demo site, so nothing is sent."}
          </p>
        )}
      </div>
    </section>
  );
}

import { pillars } from "@/lib/data";
import { Icon } from "./Icon";
import { Mascot } from "./art/Mascot";
import { Sparkle } from "./art/Doodles";

/** About the company: why Marlowby exists and how it supports local communities. */
export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-story">
          <div className="section-head" data-reveal>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              About Marlowby
            </span>
            <h2 id="about-title" className="h2">
              Built to keep local <em className="serif">local</em>.
            </h2>
          </div>
          <div className="about-copy" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
            <p>
              Marlowby started with two friends who kept coming home from trips with suitcases full of finds from
              small shops: hot sauce from a corner market, a mug from a neighborhood studio, a record from a label
              nobody back home had heard of.
            </p>
            <p>
              Most of those makers had no easy way to reach people outside their own city. So we&apos;re building
              one: a monthly box that sends the best of one American city to curious people everywhere, and sends
              the money back to the people who made it.
            </p>
            <p className="about-sign">The Marlowby team, Kansas City</p>
          </div>
          <div className="about-mascot" aria-hidden="true">
            <Mascot mood="happy" />
            <p className="doodle-note">hi, neighbor!</p>
            <Sparkle className="about-spark" />
          </div>
        </div>

        <div className="about-pillars">
          <p className="about-pillars-title" data-reveal>
            Our mission: help local businesses thrive by sharing their cities with the whole country.
          </p>
          <ul>
            {pillars.map((p, i) => (
              <li key={p.title} className="pillar" data-reveal style={{ "--d": i } as React.CSSProperties}>
                <span className="pillar-icon">
                  <Icon name={p.icon} size={20} strokeWidth={1.8} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

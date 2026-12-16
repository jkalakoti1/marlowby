import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";

const tints = ["#F4B6C6", "#FFD39A", "#A9D0FF", "#B9E4C9", "#D7C6F5", "#FFC2A8", "#9EDBD2", "#F7DB8B"];

function Card({ t, i }: { t: (typeof testimonials)[number]; i: number }) {
  const initials = t.name
    .split(" ")
    .map((w) => w[0])
    .join("");
  return (
    <figure className="review">
      <div className="review-stars" aria-label="Rated 5 out of 5">
        {Array.from({ length: 5 }).map((_, k) => (
          <Star key={k} size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
        ))}
      </div>
      <blockquote>“{t.quote}”</blockquote>
      <figcaption>
        <span className="review-avatar" style={{ background: tints[i % tints.length] }} aria-hidden="true">
          {initials}
        </span>
        <span>
          <strong>{t.name}</strong>
          <span>
            {t.city} · {t.box}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const rows = [testimonials.slice(0, 4), testimonials.slice(4)];
  return (
    <section className="section reviews" aria-labelledby="reviews-title">
      <div className="container">
        <div className="section-head center" data-reveal>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Preview testers
          </span>
          <h2 id="reviews-title" className="h2">
            Notes from our <em className="serif">pilot boxes</em>.
          </h2>
        </div>
      </div>
      <div className="reviews-rows" data-reveal>
        {rows.map((row, r) => (
          <div key={r} className={`reviews-track${r === 1 ? " is-reverse" : ""}`}>
            <div className="reviews-set">
              {row.map((t, i) => (
                <Card key={t.name} t={t} i={i + r * 4} />
              ))}
            </div>
            <div className="reviews-set" aria-hidden="true">
              {row.map((t, i) => (
                <Card key={t.name} t={t} i={i + r * 4} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="fineprint container" data-reveal>
        Fictional reviews from pilot-box testers, for illustration.
      </p>
    </section>
  );
}

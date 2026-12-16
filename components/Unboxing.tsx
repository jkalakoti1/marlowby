import { BookOpen, Headphones, Leaf, Mail, Recycle, Snowflake } from "lucide-react";
import { Cloud } from "./Cloud";
import { LogoMark } from "./Logo";
import { GoodArt, type GoodKind } from "./art/Vignettes";

const goods: { label: string; kind: GoodKind; x: number; y: number }[] = [
  { label: "Coffee", kind: "coffee", x: 12, y: 19 },
  { label: "Preserves", kind: "jam", x: 31, y: 2 },
  { label: "Recipe cards", kind: "recipe", x: 50, y: -6 },
  { label: "Spices", kind: "spice", x: 69, y: 2 },
  { label: "Grains", kind: "grain", x: 88, y: 19 },
];

const features = [
  {
    Icon: Leaf,
    title: "4–10 artisan goods",
    text: "Small-batch and seasonal, often never exported before.",
  },
  {
    Icon: BookOpen,
    title: "Chef recipe cards",
    text: "Dishes from cooks in the region, tested in ordinary home kitchens.",
  },
  {
    Icon: Mail,
    title: "Producer postcards",
    text: "Meet the people behind every jar, in their own words.",
  },
  {
    Icon: Headphones,
    title: "A playlist for the table",
    text: "Scan the lid to hear the region while you cook.",
  },
];

export function Unboxing() {
  return (
    <section id="inside" className="section inside" aria-labelledby="inside-title">
      <div className="container inside-grid">
        <div className="unbox" data-reveal aria-hidden="true">
          <div className="unbox-clouds">
            <Cloud variant="c" className="unbox-cloud unbox-cloud-1" />
            <Cloud variant="a" className="unbox-cloud unbox-cloud-2" />
          </div>

          <div className="unbox-stage">
            <svg className="unbox-back" viewBox="0 0 400 360">
              <rect x="94" y="182" width="212" height="26" rx="6" fill="#CFE0F7" stroke="#1C2F4D" strokeWidth="2" />
              <rect className="flap flap-left" x="92" y="183" width="106" height="14" rx="5" />
              <rect className="flap flap-right" x="202" y="183" width="106" height="14" rx="5" />
            </svg>

            <ul className="goods">
              {goods.map(({ label, kind, x, y }, i) => (
                <li key={label} className="good" style={{ "--x": `${x}%`, "--y": `${y}%`, "--i": i } as React.CSSProperties}>
                  <span className="good-bubble">
                    <GoodArt kind={kind} />
                  </span>
                  <span className="good-label">{label}</span>
                </li>
              ))}
            </ul>

            <svg className="unbox-front" viewBox="0 0 400 360">
              <defs>
                <linearGradient id="box-front" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#FFFFFF" />
                  <stop offset="1" stopColor="#EEF5FF" />
                </linearGradient>
              </defs>
              <rect x="90" y="190" width="220" height="140" rx="16" fill="url(#box-front)" stroke="#1C2F4D" strokeWidth="2.2" />
              <rect x="186" y="191" width="28" height="56" fill="#BFD8FF" opacity=".7" />
              <path d="M186 247l7-5 7 5 7-5 7 5" fill="none" stroke="#9DC2FA" strokeWidth="1.5" />
              <rect x="122" y="268" width="156" height="34" rx="17" fill="#F2F7FF" stroke="#1C2F4D" strokeWidth="1.6" />
              <g stroke="#1C2F4D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity=".55">
                <path d="M110 230v-16m-5 5 5-5 5 5M126 230v-16m-5 5 5-5 5 5" />
              </g>
              <g transform="rotate(-8 276 226)">
                <rect x="248" y="212" width="56" height="28" rx="4" fill="#FFF4DC" stroke="#1C2F4D" strokeWidth="1.6" />
                <text x="276" y="230" textAnchor="middle" className="unbox-sticker">
                  YUM!
                </text>
              </g>
              <text x="200" y="290" textAnchor="middle" className="unbox-text">
                FLOWN FRESH · 4°C
              </text>
            </svg>

            <div className="unbox-badge">
              <LogoMark size={30} />
            </div>
          </div>
        </div>

        <div className="inside-copy">
          <div className="section-head" data-reveal>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Inside every box
            </span>
            <h2 id="inside-title" className="h2">
              A whole region, <em className="serif">neatly packed</em>.
            </h2>
            <p className="lead">
              Each box is a short trip: the pantry staples locals swear by, the recipes to use them, and the stories of
              the people who made them.
            </p>
          </div>

          <ul className="features">
            {features.map(({ Icon, title, text }, i) => (
              <li key={title} className="feature" data-reveal style={{ "--d": i } as React.CSSProperties}>
                <span className="feature-icon">
                  <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <ul className="pills" data-reveal aria-label="Packaging promises">
            <li>
              <Snowflake size={14} aria-hidden="true" /> 2–6°C cold-chain
            </li>
            <li>
              <Recycle size={14} aria-hidden="true" /> 100% compostable liners
            </li>
            <li>
              <Leaf size={14} aria-hidden="true" /> Carbon-balanced flights
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

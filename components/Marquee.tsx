import { Plane } from "lucide-react";
import { marqueeCities } from "@/lib/data";

/** Endless ticker of destinations. The duplicate half is hidden from assistive tech. */
export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {marqueeCities.map((c) => (
        <li key={c}>
          <span>{c}</span>
          <Plane size={16} aria-hidden="true" className="marquee-plane" />
        </li>
      ))}
    </ul>
  );
  return (
    <section className="marquee" aria-label="Some of the places we fly from">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}

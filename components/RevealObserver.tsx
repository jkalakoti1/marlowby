"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Marks every [data-reveal] element with `data-revealed` the first time it scrolls into view.
 * (An attribute, not a class: React rewrites className on re-render and would wipe a class.)
 * The `js` class on <html> (set by an inline script before paint) is what hides
 * them initially, so content stays visible if JavaScript never runs.
 */
export function RevealObserver() {
  const pathname = usePathname();
  // Re-scan on every route change so client-side navigations get their reveals too.
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])"));
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.setAttribute("data-revealed", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-revealed", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}

"use client";

import { useRef } from "react";

/** A link that leans gently toward the pointer. Inert on touch and with reduced motion. */
export function MagneticLink({
  href,
  className = "",
  children,
  strength = 0.28,
  onClick,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
  strength?: number;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  function move(e: React.PointerEvent<HTMLAnchorElement>) {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength * 1.2;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  }

  function leave() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <a ref={ref} href={href} className={`magnetic ${className}`} onPointerMove={move} onPointerLeave={leave} onClick={onClick}>
      {children}
    </a>
  );
}

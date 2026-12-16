"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { ScrollProgress } from "./ScrollProgress";

const links = [
  { label: "How it works", href: "#how" },
  { label: "Cities", href: "#destinations" },
  { label: "Inside the box", href: "#inside" },
  { label: "About", href: "#about" },
  { label: "Plans", href: "#plans" },
  { label: "FAQ", href: "#faq" },
];

export function Header() {
  const pathname = usePathname();
  const base = pathname === "/" ? "" : "/";
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstMobileLink = useRef<HTMLAnchorElement>(null);

  // Glass header once the page moves.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the section crossing the middle of the viewport (re-scanned per route).
  useEffect(() => {
    setActive(null);
    const ids = ["top", ...links.map((l) => l.href.slice(1))];
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id === "top" ? null : `#${e.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Slide the pill to the hovered link, falling back to the active section.
  const placePill = useCallback(() => {
    const nav = navRef.current;
    const pill = pillRef.current;
    if (!nav || !pill) return;
    const target = hover ?? active;
    const link = target ? nav.querySelector<HTMLAnchorElement>(`a[data-target="${target}"]`) : null;
    if (!link) {
      pill.style.opacity = "0";
      return;
    }
    pill.style.opacity = "1";
    pill.style.width = `${link.offsetWidth}px`;
    pill.style.transform = `translateX(${link.offsetLeft}px)`;
  }, [hover, active]);

  useEffect(() => {
    placePill();
    window.addEventListener("resize", placePill);
    return () => window.removeEventListener("resize", placePill);
  }, [placePill]);

  // Mobile menu: lock scroll, close on Escape, manage focus.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstMobileLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 960) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const toTop = (e: React.MouseEvent) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      setOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      history.replaceState(null, "", "/");
    }
  };

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="container header-inner">
        <Logo onClick={toTop} />

        <nav ref={navRef} className="nav" aria-label="Primary" onMouseLeave={() => setHover(null)}>
          <span ref={pillRef} className="nav-pill" aria-hidden="true" />
          {links.map((l) => (
            <a
              key={l.href}
              href={`${base}${l.href}`}
              data-target={l.href}
              className={`nav-link${active === l.href ? " is-active" : ""}`}
              aria-current={active === l.href ? "true" : undefined}
              onMouseEnter={() => setHover(l.href)}
              onFocus={() => setHover(l.href)}
              onBlur={() => setHover(null)}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href={`${base}#plans`} className="btn btn-dark btn-sm header-cta">
            Get started <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu${open ? " is-open" : ""}`} inert={!open} aria-hidden={!open}>
        <nav aria-label="Mobile" className="mobile-nav">
          {links.map((l, i) => (
            <a
              key={l.href}
              ref={i === 0 ? firstMobileLink : undefined}
              href={`${base}${l.href}`}
              className="mobile-link"
              style={{ "--i": i } as React.CSSProperties}
              onClick={() => setOpen(false)}
            >
              <span>{l.label}</span>
              <ArrowUpRight size={22} aria-hidden="true" />
            </a>
          ))}
          <a
            href={`${base}#plans`}
            className="btn btn-dark mobile-cta"
            style={{ "--i": links.length } as React.CSSProperties}
            onClick={() => setOpen(false)}
          >
            Get started <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </nav>
        <p className="mobile-note">A new U.S. city arrives at your door every month.</p>
      </div>

      <ScrollProgress />
    </header>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { hub, type Destination } from "@/lib/data";

type V3 = [number, number, number];
const RAD = Math.PI / 180;
const TAU = Math.PI * 2;

const unit = (lat: number, lon: number): V3 => {
  const la = lat * RAD;
  const lo = lon * RAD;
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
};

function slerp(a: V3, b: V3, t: number): V3 {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const w = Math.acos(dot);
  if (w < 1e-6) return a;
  const s = Math.sin(w);
  const k1 = Math.sin((1 - t) * w) / s;
  const k2 = Math.sin(t * w) / s;
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
}

const angleBetween = (a: V3, b: V3) =>
  Math.acos(Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));

/** Shortest signed angular distance from a to b. */
const wrapAngle = (d: number) => Math.atan2(Math.sin(d), Math.cos(d));

// North-pointing airliner silhouette, 14 units tall.
const PLANE = "M0-7c1 0 1.4 1.5 1.4 3v3L7 2.5V4L1.4 2.4l-.2 2.8L3 6.6v1L0 6.8l-3 .8v-1l1.8-1.4-.2-2.8L-7 4V2.5L-1.4-1v-3C-1.4-5.5-1-7 0-7Z";

// Evenly spread dots for the sphere texture.
const DOTS: V3[] = (() => {
  const n = 1100;
  const out: V3[] = [];
  const g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - ((i + 0.5) * 2) / n;
    const r = Math.sqrt(1 - y * y);
    const phi = i * g;
    out.push([Math.cos(phi) * r, y, Math.sin(phi) * r]);
  }
  return out;
})();

const CLOUDS = [
  { lat: 48, lon: -20, speed: 0.05, size: 1.1 },
  { lat: 22, lon: 40, speed: 0.035, size: 0.9 },
  { lat: -8, lon: 100, speed: 0.045, size: 1.2 },
  { lat: 30, lon: 160, speed: 0.04, size: 0.8 },
  { lat: -32, lon: -140, speed: 0.05, size: 1 },
  { lat: 12, lon: -80, speed: 0.03, size: 1.15 },
  { lat: 58, lon: 120, speed: 0.04, size: 0.85 },
  { lat: -45, lon: 10, speed: 0.035, size: 1 },
  { lat: 5, lon: -170, speed: 0.045, size: 0.9 },
];

export function Globe({
  destinations,
  activeId,
  onSelect,
  ariaLabel = "A spinning globe with flight routes from eight destinations to the Marlowby hub. Drag to spin it, or tap a pin.",
}: {
  destinations: Destination[];
  activeId: string;
  onSelect: (id: string) => void;
  ariaLabel?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(activeId);
  const selectRef = useRef(onSelect);
  const state = useRef({
    rot: 0,
    tilt: 0.35,
    targetRot: 0,
    targetTilt: 0.35,
    following: true,
    dragging: false,
    vr: 0,
    vt: 0,
    lastX: 0,
    lastY: 0,
    downX: 0,
    downY: 0,
    hits: [] as { id: string; x: number; y: number }[],
  });

  useEffect(() => {
    selectRef.current = onSelect;
  }, [onSelect]);

  // Turn the globe toward the selected destination.
  useEffect(() => {
    activeRef.current = activeId;
    const d = destinations.find((x) => x.id === activeId);
    if (!d) return;
    const s = state.current;
    s.targetRot = d.lon * RAD;
    s.targetTilt = d.lat * RAD * 0.75;
    s.following = true;
    s.vr = 0;
    s.vt = 0;
  }, [activeId, destinations]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const planePath = new Path2D(PLANE);
    const hubV = unit(hub.lat, hub.lon);
    const routes = destinations.map((d) => {
      const a = unit(d.lat, d.lon);
      const w = angleBetween(a, hubV);
      const samples: V3[] = [];
      const N = 72;
      for (let i = 0; i <= N; i++) {
        const t = i / N;
        const p = slerp(a, hubV, t);
        const alt = 1 + (0.06 + 0.2 * (w / Math.PI)) * Math.sin(Math.PI * t);
        samples.push([p[0] * alt, p[1] * alt, p[2] * alt]);
      }
      return { d, v: a, samples };
    });

    let size = 0;
    let dpr = 1;
    const resize = () => {
      const w = wrap.clientWidth;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = w;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(w * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${w}px`;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const s = state.current;
    // Start facing the first selection without an initial spin.
    s.rot = s.targetRot;
    s.tilt = s.targetTilt;

    let raf = 0;
    let running = false;
    let last = performance.now();
    let clock = 0;

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduce) clock += dt;

      // Motion model: drag > inertia > follow target > idle drift.
      if (!s.dragging) {
        if (Math.abs(s.vr) > 0.0002 || Math.abs(s.vt) > 0.0002) {
          s.rot += s.vr;
          s.tilt += s.vt;
          s.vr *= 0.93;
          s.vt *= 0.93;
        } else if (s.following) {
          const k = reduce ? 1 : 1 - Math.pow(0.0025, dt);
          s.rot += wrapAngle(s.targetRot - s.rot) * k;
          s.tilt += (s.targetTilt - s.tilt) * k;
        } else if (!reduce) {
          s.rot += dt * 0.05;
        }
      }
      s.tilt = Math.max(-0.9, Math.min(0.9, s.tilt));

      draw();
      if (running) raf = requestAnimationFrame(frame);
    };

    const draw = () => {
      const W = size;
      const cx = W / 2;
      const cy = W / 2;
      const R = W * 0.36;
      const cr = Math.cos(s.rot);
      const sr = Math.sin(s.rot);
      const ct = Math.cos(s.tilt);
      const st = Math.sin(s.tilt);

      const view = (v: V3): V3 => {
        const x = v[0] * cr - v[2] * sr;
        const z1 = v[0] * sr + v[2] * cr;
        const y = v[1] * ct - z1 * st;
        const z = v[1] * st + z1 * ct;
        return [x, y, z];
      };
      const screen = (p: V3) => [cx + p[0] * R, cy - p[1] * R] as const;
      const visible = (p: V3) => p[2] > 0 || p[0] * p[0] + p[1] * p[1] > 1;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, W);

      // Atmosphere glow.
      const glow = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.28);
      glow.addColorStop(0, "rgba(76,141,255,0.20)");
      glow.addColorStop(1, "rgba(76,141,255,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.28, 0, TAU);
      ctx.fill();

      // Orbit ring (back half) with a little satellite plane.
      const orbitA = clock * 0.35;
      const ring = (front: boolean) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.32);
        ctx.strokeStyle = "rgba(47,111,235,0.22)";
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 6]);
        ctx.beginPath();
        ctx.ellipse(0, 0, R * 1.32, R * 0.34, 0, front ? 0 : Math.PI, front ? Math.PI : TAU);
        ctx.stroke();
        ctx.setLineDash([]);
        const a = orbitA % TAU;
        const inFront = Math.sin(a) > 0;
        if (inFront === front) {
          const x = R * 1.32 * Math.cos(a);
          const y = R * 0.34 * Math.sin(a);
          const tx = -R * 1.32 * Math.sin(a);
          const ty = R * 0.34 * Math.cos(a);
          ctx.translate(x, y);
          ctx.rotate(Math.atan2(ty, tx) + Math.PI / 2);
          ctx.scale(0.85, 0.85);
          ctx.fillStyle = "#0B1B33";
          ctx.fill(planePath);
        }
        ctx.restore();
      };
      ring(false);

      // Sphere body.
      const body = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      body.addColorStop(0, "#FFFFFF");
      body.addColorStop(0.55, "#EEF5FF");
      body.addColorStop(1, "#D2E4FF");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = "rgba(47,111,235,0.14)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Dotted texture.
      for (const d of DOTS) {
        const p = view(d);
        if (p[2] <= 0) continue;
        ctx.fillStyle = `rgba(47,111,235,${(0.08 + 0.32 * p[2]).toFixed(3)})`;
        const [x, y] = screen(p);
        const r = 0.6 + 0.7 * p[2];
        ctx.fillRect(x - r / 2, y - r / 2, r, r);
      }

      // Equator, for orientation.
      ctx.strokeStyle = "rgba(47,111,235,0.12)";
      ctx.beginPath();
      let pen = false;
      for (let i = 0; i <= 96; i++) {
        const p = view(unit(0, (i / 96) * 360 - 180));
        const [x, y] = screen(p);
        if (p[2] > 0) {
          if (pen) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
          pen = true;
        } else pen = false;
      }
      ctx.stroke();

      // Cloud shadows on the surface.
      const cloudsNow = CLOUDS.map((c) => {
        const lon = c.lon + clock * c.speed * 60;
        return { c, surf: view(unit(c.lat, lon)), up: view(unit(c.lat, lon).map((n) => n * 1.07) as V3) };
      });
      for (const { c, surf } of cloudsNow) {
        if (surf[2] <= 0.05) continue;
        const [x, y] = screen(surf);
        const r = R * 0.05 * c.size;
        ctx.fillStyle = `rgba(47,111,235,${(0.07 * surf[2]).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(x + r * 0.3, y + r * 0.5, r * 1.6 * (0.4 + 0.6 * surf[2]), r * 0.7, 0, 0, TAU);
        ctx.fill();
      }

      // Routes.
      const active = activeRef.current;
      for (const route of routes) {
        const isActive = route.d.id === active;
        ctx.lineWidth = isActive ? 2 : 1.1;
        ctx.strokeStyle = isActive ? route.d.color : "rgba(47,111,235,0.28)";
        ctx.beginPath();
        let on = false;
        for (const sample of route.samples) {
          const p = view(sample);
          const [x, y] = screen(p);
          if (visible(p)) {
            if (on) ctx.lineTo(x, y);
            else ctx.moveTo(x, y);
            on = true;
          } else on = false;
        }
        ctx.stroke();
      }

      // Hub.
      const hp = view(hubV);
      if (hp[2] > 0) {
        const [x, y] = screen(hp);
        ctx.fillStyle = "#0B1B33";
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = "rgba(11,27,51,0.25)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, TAU);
        ctx.stroke();
        label(x, y, hub.label, "#0B1B33", false);
      }

      // Destination pins.
      const hits: { id: string; x: number; y: number }[] = [];
      for (const route of routes) {
        const p = view(route.v);
        if (p[2] <= 0) continue;
        const [x, y] = screen(p);
        hits.push({ id: route.d.id, x, y });
        const isActive = route.d.id === active;
        const pulse = (clock * 0.8 + route.d.lat * 0.01) % 1;
        ctx.strokeStyle = hexA(route.d.color, (1 - pulse) * 0.6);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x, y, 5 + pulse * (isActive ? 16 : 10), 0, TAU);
        ctx.stroke();
        ctx.fillStyle = route.d.color;
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, isActive ? 6.5 : 4.5, 0, TAU);
        ctx.fill();
        ctx.stroke();
      }
      s.hits = hits;

      // Clouds above the surface.
      for (const { c, up } of cloudsNow) {
        if (up[2] <= 0.04) continue;
        const [x, y] = screen(up);
        const r = R * 0.045 * c.size;
        const a = Math.min(1, up[2] * 1.8);
        const squash = 0.45 + 0.55 * up[2];
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(squash, 1);
        ctx.fillStyle = `rgba(255,255,255,${(0.95 * a).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(-r * 0.95, r * 0.15, r * 0.62, 0, TAU);
        ctx.arc(0, -r * 0.2, r * 0.9, 0, TAU);
        ctx.arc(r * 0.95, r * 0.12, r * 0.66, 0, TAU);
        ctx.fill();
        ctx.fillRect(-r * 0.95, r * 0.1, r * 1.9, r * 0.62);
        ctx.restore();
      }

      // Planes flying each route.
      for (const route of routes) {
        const isActive = route.d.id === active;
        const speed = isActive ? 0.16 : 0.08;
        const t = (clock * speed + route.d.lon * 0.003 + 1) % 1;
        const i = Math.min(route.samples.length - 2, Math.floor(t * (route.samples.length - 1)));
        const p = view(route.samples[i]);
        const q = view(route.samples[i + 1]);
        if (!visible(p)) continue;
        const [x, y] = screen(p);
        const [x2, y2] = screen(q);
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.atan2(y2 - y, x2 - x) + Math.PI / 2);
        const sc = isActive ? 1 : 0.7;
        ctx.scale(sc, sc);
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#fff";
        ctx.lineJoin = "round";
        ctx.stroke(planePath);
        ctx.fillStyle = isActive ? "#0B1B33" : "#4C6A99";
        ctx.fill(planePath);
        ctx.restore();
      }

      // Label for the active destination.
      const act = routes.find((r) => r.d.id === active);
      if (act) {
        const p = view(act.v);
        if (p[2] > 0) {
          const [x, y] = screen(p);
          label(x, y, `${act.d.city}, ${act.d.country}`, act.d.color, true);
        }
      }

      ring(true);
    };

    function label(x: number, y: number, text: string, color: string, strong: boolean) {
      ctx!.save();
      ctx!.font = `${strong ? 600 : 500} ${strong ? 13 : 11}px "DM Sans", system-ui, sans-serif`;
      const w = ctx!.measureText(text).width;
      const h = strong ? 26 : 22;
      const px = x + 12;
      const py = y - h - 8;
      ctx!.shadowColor = "rgba(11,27,51,0.12)";
      ctx!.shadowBlur = 14;
      ctx!.shadowOffsetY = 4;
      ctx!.fillStyle = "#fff";
      roundRect(ctx!, px, py, w + (strong ? 30 : 20), h, h / 2);
      ctx!.fill();
      ctx!.shadowColor = "transparent";
      ctx!.fillStyle = color;
      ctx!.beginPath();
      ctx!.arc(px + (strong ? 13 : 10), py + h / 2, strong ? 3.5 : 2.5, 0, TAU);
      ctx!.fill();
      ctx!.fillStyle = "#0B1B33";
      ctx!.textBaseline = "middle";
      ctx!.fillText(text, px + (strong ? 22 : 16), py + h / 2 + 0.5);
      ctx!.restore();
    }

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { rootMargin: "100px" });
    io.observe(canvas);

    // Pointer interaction: drag to spin, tap a pin to select it.
    const hitAt = (x: number, y: number) => {
      let best: { id: string; d: number } | null = null;
      for (const h of s.hits) {
        const d = Math.hypot(h.x - x, h.y - y);
        if (d < 18 && (!best || d < best.d)) best = { id: h.id, d };
      }
      return best?.id ?? null;
    };
    const local = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top] as const;
    };
    const down = (e: PointerEvent) => {
      s.dragging = true;
      s.lastX = s.downX = e.clientX;
      s.lastY = s.downY = e.clientY;
      s.vr = s.vt = 0;
      canvas.setPointerCapture(e.pointerId);
      canvas.classList.add("is-dragging");
      start();
    };
    const move = (e: PointerEvent) => {
      if (s.dragging) {
        const k = 1 / (size * 0.36 || 1);
        const dx = e.clientX - s.lastX;
        const dy = e.clientY - s.lastY;
        s.lastX = e.clientX;
        s.lastY = e.clientY;
        s.rot -= dx * k;
        s.tilt += dy * k;
        s.vr = -dx * k;
        s.vt = dy * k;
        s.following = false;
        if (reduce) draw();
        return;
      }
      const [x, y] = local(e);
      canvas.style.cursor = hitAt(x, y) ? "pointer" : "";
    };
    const up = (e: PointerEvent) => {
      if (!s.dragging) return;
      s.dragging = false;
      canvas.classList.remove("is-dragging");
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
      if (Math.hypot(e.clientX - s.downX, e.clientY - s.downY) < 6) {
        s.vr = s.vt = 0;
        const [x, y] = local(e);
        const id = hitAt(x, y);
        if (id) selectRef.current(id);
      }
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, [destinations]);

  return (
    <div ref={wrapRef} className="globe">
      <canvas
        ref={canvasRef}
        className="globe-canvas"
        role="img"
        aria-label={ariaLabel}
      />
    </div>
  );
}

function hexA(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${Math.max(0, a).toFixed(3)})`;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

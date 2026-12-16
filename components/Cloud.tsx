/** Soft, flat-bottomed cloud shapes used across the sky layers. Purely decorative. */
const shapes = {
  a: {
    viewBox: "0 0 200 100",
    d: "M30 90h140a26 26 0 0 0 4-51.7 38 38 0 0 0-72-14 28 28 0 0 0-46 22A22 22 0 0 0 30 90Z",
  },
  b: {
    viewBox: "0 0 160 80",
    d: "M24 72h112a20 20 0 0 0 0-40 30 30 0 0 0-56-12 22 22 0 0 0-40 14 19 19 0 0 0-16 38Z",
  },
  c: {
    viewBox: "0 0 240 90",
    d: "M28 82h184a22 22 0 0 0 2-43.8 30 30 0 0 0-50-14 40 40 0 0 0-70 4 26 26 0 0 0-42 18A20 20 0 0 0 28 82Z",
  },
} as const;

export type CloudVariant = keyof typeof shapes;

export function Cloud({
  variant = "a",
  className = "",
  style,
}: {
  variant?: CloudVariant;
  className?: string;
  style?: React.CSSProperties;
}) {
  const s = shapes[variant];
  return (
    <svg className={`cloud ${className}`} style={style} viewBox={s.viewBox} aria-hidden="true" focusable="false">
      <path d={s.d} fill="url(#cloud-fill)" />
    </svg>
  );
}

/** Shared gradient for every <Cloud />. Rendered once in the layout. */
export function CloudDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="cloud-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".72" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E6F0FD" />
        </linearGradient>
      </defs>
    </svg>
  );
}

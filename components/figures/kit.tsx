import type { ReactNode } from "react";

// The drawing tools behind every figure in a worked example. Figures are drawn in
// charcoal, with clay for the one thing the question is about.

export const INK = "#262620";
export const CLAY = "#A3452B";

export function Figure({ label, w = 520, h = 400, children }: { label: string; w?: number; h?: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full" role="img" aria-label={label}>
      <g fontFamily="var(--font-sans)" fontSize="18" fill={INK} strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  );
}

/** Plots y = f(x) as an SVG path, given the two axis scales. */
export function plot(f: (x: number) => number, from: number, to: number, X: (x: number) => number, Y: (y: number) => number, n = 120) {
  return Array.from({ length: n + 1 }, (_, i) => from + ((to - from) * i) / n)
    .map((x, i) => `${i ? "L" : "M"}${X(x).toFixed(1)} ${Y(f(x)).toFixed(1)}`)
    .join("");
}

export const Axes = ({ d }: { d: string }) => <path d={d} fill="none" stroke={INK} strokeWidth="2.5" />;
export const Curve = ({ d, color = INK }: { d: string; color?: string }) => (
  <path d={d} fill="none" stroke={color} strokeWidth="4.5" />
);
export const Guide = ({ d }: { d: string }) => <path d={d} fill="none" stroke={INK} strokeWidth="2" strokeDasharray="3 7" opacity="0.7" />;
export const Dot = ({ x, y, color = CLAY }: { x: number; y: number; color?: string }) => <circle cx={x} cy={y} r="8" fill={color} />;

export function Arrow({ from, to, color = INK, width = 4.5 }: { from: [number, number]; to: [number, number]; color?: string; width?: number }) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const a = Math.atan2(y2 - y1, x2 - x1);
  // The two back corners of the arrowhead, one on each side of the line.
  const corner = (side: 1 | -1) =>
    `${(x2 - 15 * Math.cos(a) + side * 9 * Math.sin(a)).toFixed(1)} ${(y2 - 15 * Math.sin(a) - side * 9 * Math.cos(a)).toFixed(1)}`;
  return (
    <>
      <path d={`M${x1} ${y1}L${(x2 - 12 * Math.cos(a)).toFixed(1)} ${(y2 - 12 * Math.sin(a)).toFixed(1)}`} stroke={color} strokeWidth={width} fill="none" />
      <path d={`M${x2} ${y2}L${corner(1)}L${corner(-1)}Z`} fill={color} stroke="none" />
    </>
  );
}

/** A chemical formula: "H_2O" lowers the 2, and "Zn^{2+}" raises the 2+. */
export function Formula({ children }: { children: string }) {
  let shift = 0;
  return (
    <>
      {children
        .split(/([_^](?:\{[^}]+\}|.))/)
        .filter(Boolean)
        .map((part, i) => {
          const mark = part.match(/^([_^])\{?([^}]+)\}?$/);
          const to = mark ? (mark[1] === "_" ? 5 : -7) : 0;
          const dy = to - shift;
          shift = to;
          return (
            <tspan key={i} dy={dy || undefined} fontSize={mark ? "0.68em" : undefined}>
              {mark ? mark[2] : part}
            </tspan>
          );
        })}
    </>
  );
}

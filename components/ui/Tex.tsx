import { Fragment, type ReactNode } from "react";
import { math } from "@/lib/fonts";
import { cn } from "@/lib/utils";

/**
 * Sets a short equation without a math library. The markup is:
 *   ^{2}  superscript      _{a}  subscript      *x*  italic variable
 *   @f{top}{bottom}  fraction      @r{x}  square root
 *   @i{0}{1}  integral from 0 to 1, or @i{}{} for one without limits
 * Two or more spaces separate two statements on one line.
 *
 * Inline equations never break. With `wrap`, a long one can continue on a second
 * line, so it fits a phone without scrolling sideways.
 */
export default function Tex({ children, wrap = false, className }: { children: string; wrap?: boolean; className?: string }) {
  const base = cn(math.variable, "whitespace-nowrap font-math", className);
  // The math face is a little smaller than our own at the same size.
  if (!wrap) return <span className={cn(base, "text-[1.06em]")}>{parse(children)}</span>;

  const { parts, statements } = split(children);
  return (
    <span className={cn(base, "flex flex-wrap items-baseline gap-y-1", statements ? "gap-x-[1.1em]" : "gap-x-[0.28em]")}>
      {parts.map((part, i) => (
        <Fragment key={i}>
          <span>{parse(part)}</span>{" "}
        </Fragment>
      ))}
    </span>
  );
}

/** Breaks an equation where you would on paper: before the second "=", or before an arrow. */
function split(src: string): { parts: string[]; statements: boolean } {
  const statements = src.split(/ {2,}/);
  if (statements.length > 1) return { parts: statements, statements: true };

  const signs: number[] = [];
  let depth = 0;
  for (let i = 0; i < src.length; i++) {
    if (src[i] === "{") depth++;
    else if (src[i] === "}") depth--;
    else if (depth === 0 && /^ [=≈→⇌] /.test(src.slice(i, i + 3))) signs.push(i);
  }
  const cuts = signs.filter((at, n) => n > 0 || /[→⇌]/.test(src[at + 1]));
  const edges = [-1, ...cuts, src.length];
  return { parts: edges.slice(1).map((end, n) => src.slice(edges[n] + 1, end)), statements: false };
}

function parse(src: string): ReactNode[] {
  const out: ReactNode[] = [];
  let buf = "";
  let i = 0;

  const push = (node: ReactNode) => {
    if (buf) out.push(buf);
    buf = "";
    out.push(node);
  };
  // Reads "{...}" starting at `at`; returns the inside and the index after it.
  const group = (at: number): [string, number] => {
    let depth = 0;
    for (let j = at; j < src.length; j++) {
      if (src[j] === "{") depth++;
      else if (src[j] === "}" && --depth === 0) return [src.slice(at + 1, j), j + 1];
    }
    throw new Error(`Unbalanced braces in equation: ${src}`);
  };

  while (i < src.length) {
    const two = src.slice(i, i + 2);
    if (two === "^{" || two === "_{") {
      const [inner, end] = group(i + 1);
      push(two === "^{" ? <sup key={i}>{parse(inner)}</sup> : <sub key={i}>{parse(inner)}</sub>);
      i = end;
    } else if (two === "@f") {
      const [top, mid] = group(i + 2);
      const [bottom, end] = group(mid);
      push(
        <span key={i} className="frac">
          <span>{parse(top)}</span>
          <span className="sr-only"> over </span>
          <span>{parse(bottom)}</span>
        </span>
      );
      i = end;
    } else if (two === "@i") {
      const [low, mid] = group(i + 2);
      const [high, end] = group(mid);
      push(
        <span key={i} className="integral">
          <span className="sr-only">{low ? `the integral from ${low} to ${high} of ` : "the integral of "}</span>
          <svg viewBox="0 0 22 50" aria-hidden="true">
            <path d="M18.6 6.4C17.8 1.4 12.7 1.6 11.9 9.6L9.1 40.6C8.4 48.4 4.1 48.6 3.3 43.8" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
            <circle cx="18" cy="6.9" r="1.9" fill="currentColor" />
            <circle cx="3.9" cy="43.3" r="1.9" fill="currentColor" />
          </svg>
          {low && (
            <span aria-hidden="true">
              <span>{parse(high)}</span>
              <span>{parse(low)}</span>
            </span>
          )}
        </span>
      );
      i = end;
    } else if (two === "@r") {
      const [inner, end] = group(i + 2);
      push(
        <span key={i} className="root">
          <span>√</span>
          <span>{parse(inner)}</span>
        </span>
      );
      i = end;
    } else if (src[i] === "*") {
      const end = src.indexOf("*", i + 1);
      if (end < 0) throw new Error(`Unclosed * in equation: ${src}`);
      push(<i key={i}>{src.slice(i + 1, end)}</i>);
      i = end + 1;
    } else {
      buf += src[i++];
    }
  }
  if (buf) out.push(buf);
  return out;
}

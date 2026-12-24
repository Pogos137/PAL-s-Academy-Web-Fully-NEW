import type { ReactNode } from "react";
import Link from "next/link";
import Tex from "@/components/ui/Tex";

// Content files are plain strings. Two bits of markup are allowed in them:
//   [label](/path) or [label](https://...)   a link
//   `E = *mc*^{2}`                           an equation (see Tex)
// Links off the site are citations, so they open in a new tab.
// "one-on-one", "first-year", "Grade 9 to 12" and a strand of DNA are kept on one line,
// and a number stays with its unit or grade.
// Chemistry in plain text (CO₂, Zn²⁺) becomes real subscripts and superscripts, because
// our typeface has no small characters for them.
const TOKEN_RE =
  /\[([^\]]+)\]\(((?:\/|https?:\/\/)[^)]+)\)|`([^`]+)`|((?:\bone-on-one|\bfirst-year|\bsecond-year|\bBohr-Rutherford|\bGrades?\s\d+ to \d+)\b|[35]′-[ACGTU ]+-[35]′)|([₀-₉]+)|([⁰¹²³⁴-⁹]*[⁺⁻][⁰¹²³⁴-⁹]*)/gi;
const NORMAL = Object.fromEntries([..."₀₁₂₃₄₅₆₇₈₉"].map((c, i) => [c, `${i}`]).concat([..."⁰¹²³⁴⁵⁶⁷⁸⁹"].map((c, i) => [c, `${i}`]), [["⁺", "+"], ["⁻", "−"]]));
const normal = (t: string) => [...t].map((c) => NORMAL[c] ?? c).join("");
const UNIT_RE = /(\d) (?=Ω|(?:V|mL|L|mol|kJ|J|kg|g|m|cm|km|N|kPa|nm|μs|seconds?|minutes?|hours?|years?|students?|lessons?)\b)/g;
const keepUnits = (s: string) => s.replace(UNIT_RE, "$1\u00a0").replace(/\b(Grades?) (?=\d)/g, "$1\u00a0");

/** Content files are typed with straight apostrophes. Print the curly ones. */
export const curly = (s: string) => s.replace(/(\w)'/g, "$1\u2019");

export function renderParagraph(raw: string): ReactNode[] {
  const text = keepUnits(raw);
  const nodes: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN_RE)) {
    const at = m.index ?? 0;
    if (at > last) nodes.push(curly(text.slice(last, at)));
    const [whole, label, href, equation, word, low, high] = m;
    if (word) {
      nodes.push(
        <span key={at} className="whitespace-nowrap">
          {word}
        </span>
      );
    } else if (equation) {
      nodes.push(<Tex key={at}>{equation}</Tex>);
    } else if (low) {
      nodes.push(<sub key={at}>{normal(low)}</sub>);
    } else if (high) {
      nodes.push(<sup key={at}>{normal(high)}</sup>);
    } else if (href.startsWith("/")) {
      nodes.push(
        <Link key={at} href={href} className="link">
          {curly(label)}
        </Link>
      );
    } else {
      nodes.push(
        <a key={at} href={href} target="_blank" rel="noopener noreferrer" className="link">
          {curly(label)}
        </a>
      );
    }
    last = at + whole.length;
  }
  if (last < text.length) nodes.push(curly(text.slice(last)));
  return nodes;
}

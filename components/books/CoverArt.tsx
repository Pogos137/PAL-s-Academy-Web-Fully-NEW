import type { SubjectKey } from "@/lib/courses";

// The design stamped on each subject's cover, in one colour. All of them are drawn
// from the thing itself: the curves, spirals and trees below are calculated.

const line = { fill: "none", stroke: "currentColor", strokeWidth: 3.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const r1 = (n: number) => n.toFixed(1);

/** A thrown ball, caught at equal moments in time. */
function Throw() {
  return (
    <>
      {Array.from({ length: 13 }, (_, i) => {
        const t = (i - 6) / 6;
        return <circle key={i} cx={r1(120 + t * 104)} cy={r1(28 + t * t * 158)} r="8" {...line} fill={i === 6 ? "currentColor" : "none"} />;
      })}
      <path d="M4 210H236" {...line} />
    </>
  );
}

/** Acetylsalicylic acid, better known as aspirin. */
function Aspirin() {
  return (
    <g transform="translate(-24 14)">
      <path d="M98 88L140 112V160L98 184L57 160V112Z" {...line} />
      <path d="M99 99L130 117M130 155L99 173M67 154V118" {...line} />
      <path d="M98 88V40M96 36L72 22M101 31L77 17M98 40L124 25" {...line} />
      <path d="M140 112L166 97M189 97L215 112M211 112V146M219 112V146M215 112L254 90" {...line} />
      <g fill="currentColor" fontSize="25" fontWeight="700" textAnchor="middle">
        <text x="60" y="22">O</text>
        <text x="144" y="26">OH</text>
        <text x="178" y="99">O</text>
        <text x="215" y="173">O</text>
      </g>
    </g>
  );
}

/** The Moon's eight phases as seen from Earth, with the Sun off to the right. */
function Phases() {
  const at = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${r1(120 + 86 * Math.cos(a))} ${r1(110 - 86 * Math.sin(a))}`;
  };
  const r = 19;
  return (
    <>
      <circle cx="120" cy="110" r="15" fill="currentColor" />
      {Array.from({ length: 8 }, (_, i) => {
        const [x, y] = at(i * 45).split(" ").map(Number);
        const edge = Math.cos((i * Math.PI) / 4);
        const waxing = i < 4;
        // The dark part: down one side of the disc, then back up the line where light meets dark.
        const dark = `M${x} ${r1(y - r)}A${r} ${r} 0 0 ${waxing ? 0 : 1} ${x} ${r1(y + r)}A${r1(Math.abs(edge) * r)} ${r} 0 0 ${edge > 0 === waxing ? 0 : 1} ${x} ${r1(y - r)}Z`;
        return (
          <g key={i}>
            {i !== 4 && <path d={dark} fill="currentColor" />}
            <circle cx={x} cy={y} r={r} {...line} strokeWidth="3" />
            <path d={`M${at(i * 45 + 18)}A86 86 0 0 0 ${at(i * 45 + 27)}`} {...line} strokeWidth="2.6" />
          </g>
        );
      })}
    </>
  );
}

/** Waves spreading from two slits. */
function Slits() {
  const arcs = Array.from({ length: 8 }, (_, i) => 20 + i * 22);
  return (
    <>
      <clipPath id="slits"><path d="M0 0H240V196H0Z" /></clipPath>
      <g clipPath="url(#slits)">
        {[86, 154].map((x) => arcs.map((r) => <circle key={`${x} ${r}`} cx={x} cy="204" r={r} {...line} strokeWidth="2.6" />))}
      </g>
      <path d="M4 206H72M100 206H140M168 206H236" {...line} strokeWidth="8" strokeLinecap="butt" />
    </>
  );
}

/** Seeds in a sunflower head: each one sits 137.5 degrees round from the last. */
function Sunflower() {
  return (
    <g fill="currentColor">
      {Array.from({ length: 118 }, (_, i) => {
        const n = i + 1.5;
        const a = n * 137.508 * (Math.PI / 180);
        const d = 9.6 * Math.sqrt(n);
        return <circle key={i} cx={r1(120 + d * Math.cos(a))} cy={r1(110 + d * Math.sin(a))} r={r1(2.5 + n * 0.017)} />;
      })}
    </g>
  );
}

/** Every way six coins can land, sorted by the number of heads. */
function Coins() {
  return (
    <g fill="currentColor">
      {[1, 6, 15, 20, 15, 6, 1].map((count, col) =>
        Array.from({ length: count }, (_, i) => <circle key={`${col} ${i}`} cx={24 + col * 32} cy={r1(206 - i * 10.4)} r="4.3" />)
      )}
    </g>
  );
}

/** A search down a binary tree. */
function Tree() {
  const rows = [
    { y: 20, xs: [120] },
    { y: 78, xs: [62, 178] },
    { y: 136, xs: [33, 91, 149, 207] },
    { y: 194, xs: [18, 48, 76, 106, 134, 164, 192, 222] }
  ];
  const path = [0, 1, 2, 5];
  return (
    <>
      {rows.slice(1).map((row, d) =>
        row.xs.map((x, i) => {
          const up = rows[d].xs[Math.floor(i / 2)];
          const len = Math.hypot(x - up, 58);
          const [dx, dy] = [((x - up) / len) * 11, (58 / len) * 11];
          return <path key={x} d={`M${r1(up + dx)} ${r1(rows[d].y + dy)}L${r1(x - dx)} ${r1(row.y - dy)}`} {...line} strokeWidth="2.6" />;
        })
      )}
      {rows.map((row, d) => row.xs.map((x, i) => <circle key={x} cx={x} cy={row.y} r="10" {...line} fill={path[d] === i ? "currentColor" : "none"} />))}
    </>
  );
}

const Glyphs = ({ children, size, y }: { children: string; size: number; y: number }) => (
  <text x="120" y={y} textAnchor="middle" fontSize={size} fontWeight="700" fill="currentColor">
    {children}
  </text>
);

export type CoverDesign = SubjectKey | "science";

export const coverArt: Record<CoverDesign, () => JSX.Element> = {
  science: Phases,
  math: Throw,
  chemistry: Aspirin,
  physics: Slits,
  biology: Sunflower,
  statistics: Coins,
  cs: Tree,
  french: () => <Glyphs size={184} y={166}>{"«\u2009»"}</Glyphs>
};

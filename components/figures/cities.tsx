import { Arrow, Axes, CLAY, Curve, Dot, Figure, Guide, INK, plot } from "@/components/figures/kit";

// Figures for the worked examples on the five city pages. Everything is drawn to scale.

const PAGE = "#FFFDF9";
const SAND = "#ECE5D6";
const thin = { fill: "none", stroke: INK, strokeWidth: 3 } as const;

/* Toronto: battery life, mean 12.0 h and standard deviation 0.8 h. */
function BellCurve() {
  const X = (h: number) => 260 + (h - 12) * 92;
  const Y = (h: number) => 268 - 226 * Math.exp(-(((h - 12) / 0.8) ** 2) / 2);
  const area = (from: number, to: number) => `${plot(Y, from, to, X, (y) => y)}L${X(to).toFixed(1)} 268H${X(from).toFixed(1)}Z`;
  return (
    <Figure h={342} label="A bell curve centred on 12.0 hours. The small area to the right of 13.2 hours is shaded.">
      <path d={area(9.4, 13.2)} fill={SAND} />
      <path d={area(13.2, 14.6)} fill={CLAY} />
      <Guide d="M260 42V268" />
      <Curve d={plot(Y, 9.4, 14.6, X, (y) => y, 200)} />
      <Axes d="M14 268H506" />
      <text x="260" y="296" textAnchor="middle">12.0</text>
      <text x={X(13.2)} y="296" textAnchor="middle" fontWeight="700">13.2</text>
      <text x="260" y="330" textAnchor="middle">Battery life (hours)</text>
      <text x={X(13.55)} y="196" fontWeight="700" fill={CLAY}>?</text>
    </Figure>
  );
}

/* Mississauga: one action in the background, and one that happens during it. */
function PastTenses() {
  const drops = Array.from({ length: 21 }, (_, i) => [56 + i * 18, 118 + (i % 3) * 9]);
  return (
    <Figure h={262} label="A timeline. Pleuvoir lasts for a long stretch. Sortir is a single moment in the middle of it.">
      {drops.map(([x, y]) => <path key={x} d={`M${x} ${y}l-6 14`} stroke={INK} strokeWidth="2.5" opacity="0.55" />)}
      <rect x="40" y="158" width="390" height="40" rx="4" fill={SAND} stroke={INK} strokeWidth="3" />
      <text x="58" y="185" fontWeight="700" fontSize="20">pleuvoir</text>
      <Arrow from={[16, 214]} to={[506, 214]} width={3} />
      <path d="M268 60V214" stroke={CLAY} strokeWidth="4.5" />
      <Dot x={268} y={214} />
      <text x="268" y="42" textAnchor="middle" fontWeight="700" fontSize="22" fill={CLAY}>sortir</text>
      <text x="506" y="248" textAnchor="end">time</text>
    </Figure>
  );
}

/* Vaughan: 9 px to the centimetre. Object at 30 cm, focal length 10 cm, image at 15 cm. */
function Lens() {
  const X = (cm: number) => 320 + cm * 9;
  const AXIS = 170;
  const top = AXIS - 104;
  const image = AXIS + 52;
  return (
    <Figure h={330} label="Ray diagram. Two rays from the top of an object cross on the far side of a converging lens, where they form a smaller, upside-down image.">
      <path d="M320 34C342 92 342 210 320 268C298 210 298 92 320 34Z" fill={SAND} stroke={INK} strokeWidth="3" />
      <Axes d={`M16 ${AXIS}H506`} />
      <path d={`M${X(-30)} ${top}H320L${X(15)} ${image}M${X(-30)} ${top}L${X(15)} ${image}`} {...thin} strokeWidth="2.5" />
      <Arrow from={[X(-30), AXIS]} to={[X(-30), top]} width={5.5} />
      <Arrow from={[X(15), AXIS]} to={[X(15), image]} color={CLAY} width={5.5} />
      {[-10, 10].map((f) => <circle key={f} cx={X(f)} cy={AXIS} r="6" fill={INK} />)}
      <text x={X(-10)} y={AXIS + 28} textAnchor="middle" fontWeight="700">F</text>
      <text x={X(10) + 4} y={AXIS - 14} fontWeight="700">F</text>
      <text x={X(-30)} y={top - 14} textAnchor="middle">object</text>
      <text x={X(15) + 14} y={image + 4} fontWeight="700" fill={CLAY}>image</text>
      <path d={`M${X(-30)} 290H316M${X(-30)} 282V298M316 282V298`} {...thin} strokeWidth="2.5" />
      <path d={`M324 290H${X(15)}M324 282V298M${X(15)} 282V298`} {...thin} stroke={CLAY} strokeWidth="2.5" />
      <text x={X(-15)} y="322" textAnchor="middle">30 cm</text>
      <text x={X(7.5)} y="322" textAnchor="middle" fontWeight="700" fill={CLAY}>?</text>
    </Figure>
  );
}

/* Markham: 8.2 px to the metre. One third of a turn from the bottom is 32 m up. */
function FerrisWheel() {
  const [cx, cy, r, ground] = [188, 191.6, 164, 372];
  const at = (deg: number): [number, number] => [cx + r * Math.sin((deg * Math.PI) / 180), cy + r * Math.cos((deg * Math.PI) / 180)];
  const angles = Array.from({ length: 12 }, (_, i) => i * 30);
  const [rx, ry] = at(120);
  return (
    <Figure label="A Ferris wheel with a radius of 20 metres and its centre 22 metres above the ground. A rider has gone a third of the way around from the bottom.">
      <path d={`M14 ${ground}H506`} {...thin} strokeWidth="4" />
      <path d={`M${cx} ${cy}L${cx - 78} ${ground}M${cx} ${cy}L${cx + 78} ${ground}`} {...thin} strokeWidth="5" />
      <circle cx={cx} cy={cy} r={r} {...thin} strokeWidth="4" />
      {angles.map((a) => <path key={a} d={`M${cx} ${cy}L${at(a).map((n) => n.toFixed(1)).join(" ")}`} stroke={INK} strokeWidth="1.5" opacity="0.6" />)}
      {angles.map((a) => <circle key={a} cx={at(a)[0].toFixed(1)} cy={at(a)[1].toFixed(1)} r="11" fill={a === 120 ? CLAY : PAGE} stroke={a === 120 ? CLAY : INK} strokeWidth="3" />)}
      <path d={`M${cx} ${cy}L${rx.toFixed(1)} ${ry.toFixed(1)}`} stroke={CLAY} strokeWidth="4.5" />
      <circle cx={cx} cy={cy} r="8" fill={INK} />
      <rect x="70" y="174" width="56" height="30" fill={PAGE} />
      <text x="98" y="196" textAnchor="middle">20 m</text>
      <Guide d={`M${cx + r + 14} ${cy}H400M${(rx + 16).toFixed(1)} ${ry.toFixed(1)}H474`} />
      <Arrow from={[392, ground - 3]} to={[392, cy + 1]} width={3} />
      <text x="402" y="292">22 m</text>
      <Arrow from={[466, ground - 3]} to={[466, ry + 1]} color={CLAY} />
      <text x="480" y="246" fontWeight="700" fill={CLAY}>?</text>
    </Figure>
  );
}

/* Brampton: h = 20 - 2t and h = 14 - t cross at (6, 8). */
function Candles() {
  const X = (t: number) => 66 + t * 42;
  const Y = (h: number) => 336 - h * 14.6;
  const candle = (x: number, height: number) => (
    <g key={x}>
      <rect x={x} y={166 - height} width="26" height={height} fill={SAND} stroke={INK} strokeWidth="3" />
      <path d={`M${x + 13} ${166 - height}v-9`} stroke={INK} strokeWidth="3" />
      <path d={`M${x + 13} ${130 - height}c9 12 10 24 0 25c-10 -1 -9 -13 0 -25Z`} fill={CLAY} />
    </g>
  );
  return (
    <Figure label="Height against time for two candles. The line for the 20 centimetre candle is steeper and crosses the line for the 14 centimetre candle.">
      <Axes d="M66 24V336H506" />
      <Guide d={`M66 ${Y(8)}H${X(6)}V336`} />
      <Curve d={`M${X(0)} ${Y(20)}L${X(10)} ${Y(0)}`} />
      <Curve d={`M${X(0)} ${Y(14)}L${X(10)} ${Y(4)}`} />
      <Dot x={X(6)} y={Y(8)} />
      {candle(388, 96)}{candle(446, 67)}
      <path d="M376 166H484" stroke={INK} strokeWidth="3" />
      {[20, 14].map((h) => <text key={h} x="54" y={Y(h) + 6} textAnchor="end">{h}</text>)}
      <text x="54" y={Y(8) + 6} textAnchor="end" fontWeight="700" fill={CLAY}>?</text>
      <text x={X(0)} y="362" textAnchor="middle">0</text>
      <text x={X(6)} y="362" textAnchor="middle" fontWeight="700" fill={CLAY}>?</text>
      <text x="284" y="392" textAnchor="middle">Time (hours)</text>
      <text x="20" y="190" textAnchor="middle" transform="rotate(-90 20 190)">Height (cm)</text>
    </Figure>
  );
}

export const cityFigures = { BellCurve, PastTenses, Lens, FerrisWheel, Candles };

export type CityFigure = keyof typeof cityFigures;

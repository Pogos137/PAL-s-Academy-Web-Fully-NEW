import { Arrow, Axes, CLAY, Curve, Dot, Figure, Formula, Guide, INK, plot } from "@/components/figures/kit";

// Figures for the worked examples on the pages for one subject in one city.

const PAGE = "#FFFDF9";
const SAND = "#ECE5D6";
const thin = { fill: "none", stroke: INK, strokeWidth: 3 } as const;

/** Points of a zigzag from (x, y), going right. Used for resistors and springs. */
function zigzag(x: number, y: number, length: number, turns: number, height: number) {
  const step = length / (turns * 2);
  const mid = Array.from({ length: turns * 2 }, (_, i) => `L${(x + step * (i + 0.5)).toFixed(1)} ${y + (i % 2 ? height : -height)}`).join("");
  return `M${x} ${y}${mid}L${x + length} ${y}`;
}

/* Toronto chemistry: the three states and the enthalpy between them, to scale. */
function EnergyLevels() {
  const Y = (kj: number) => 46 - kj * 0.76;
  const levels: [number, string][] = [[0, "C + O_2"], [-110.5, "CO + ½ O_2"], [-393.5, "CO_2"]];
  return (
    <Figure h={356} label="Energy level diagram. Carbon and oxygen sit at the top, carbon monoxide 110.5 kilojoules lower, and carbon dioxide 393.5 kilojoules below the start.">
      {levels.map(([kj, name]) => (
        <g key={name}>
          <path d={`M20 ${Y(kj)}H500`} {...thin} />
          <text x="26" y={Y(kj) - 12} fontWeight="700"><Formula>{name}</Formula></text>
        </g>
      ))}
      <Arrow from={[230, Y(0) + 4]} to={[230, Y(-393.5) - 4]} />
      <text x="244" y={Y(-250)}>−393.5 kJ</text>
      <Arrow from={[400, Y(0) + 4]} to={[400, Y(-110.5) - 4]} color={CLAY} width={5.5} />
      <text x="414" y={Y(-55) + 6} fontWeight="700" fill={CLAY}>?</text>
      <Arrow from={[400, Y(-110.5) + 4]} to={[400, Y(-393.5) - 4]} />
      <text x="414" y={Y(-250)}>−283.0 kJ</text>
    </Figure>
  );
}

/* Toronto physics: the momentum before the crash, and the total after it. */
function Collision() {
  return (
    <Figure label="Two momentum arrows at right angles, one pointing east and one pointing north, both 30 000 kilogram metres per second. Their sum points north-east at 45 degrees.">
      <rect x="26" y="306" width="78" height="38" rx="8" {...thin} />
      <text x="65" y="331" textAnchor="middle" fontSize="16">car</text>
      <rect x="181" y="302" width="44" height="84" rx="8" {...thin} />
      <text x="203" y="350" textAnchor="middle" fontSize="16">van</text>
      <Guide d="M203 60H468M468 60V325" />
      <Arrow from={[203, 292]} to={[203, 62]} />
      <Arrow from={[236, 325]} to={[466, 325]} />
      <Arrow from={[203, 325]} to={[466, 62]} color={CLAY} width={5.5} />
      <path d="M262 325A59 59 0 0 0 245 283" fill="none" stroke={INK} strokeWidth="2.5" />
      <text x="270" y="296" fontWeight="700">45°</text>
      <text x="190" y="150" textAnchor="end">2000 kg</text>
      <text x="190" y="174" textAnchor="end">15 m/s</text>
      <text x="350" y="356" textAnchor="middle">1500 kg, 20 m/s</text>
      <text x="322" y="164" textAnchor="end" fontWeight="700">together</text>
      <Arrow from={[492, 124]} to={[492, 66]} width={3} />
      <text x="492" y="146" textAnchor="middle" fontWeight="700">N</text>
    </Figure>
  );
}

/* Toronto math: tan x as a curve, and the left side of the identity as dots on it. */
function Identity() {
  const X = (x: number) => 260 + x * 165;
  const Y = (y: number) => 196 - y * 52;
  const left = (x: number) => Math.sin(2 * x) / (1 + Math.cos(2 * x));
  return (
    <Figure label="The graph of tan x, with points from the left side of the identity plotted on top. Every point lands on the curve.">
      <Axes d="M24 196H498M260 16V376" />
      <Guide d={`M${X(-Math.PI / 2)} 16V376M${X(Math.PI / 2)} 16V376`} />
      <Curve d={plot(Math.tan, -1.284, 1.284, X, Y, 200)} />
      {[-1.2, -1, -0.8, -0.55, -0.27, 0, 0.27, 0.55, 0.8, 1, 1.2].map((x) => <Dot key={x} x={X(x)} y={Y(left(x))} />)}
      <text x={X(1.2) - 18} y={Y(left(1.2)) + 8} textAnchor="end" fontWeight="700">tan x</text>
      <text x="488" y="220" textAnchor="end">x</text>
      <text x="238" y="352" textAnchor="end">The dots are the</text>
      <text x="238" y="374" textAnchor="end">left side.</text>
    </Figure>
  );
}

/* Mississauga chemistry: a burette over a flask. */
function Burette() {
  return (
    <Figure label="A burette of sodium hydroxide above a flask of sulfuric acid. 18.6 millilitres have been added to 25.0 millilitres of acid.">
      <path d="M92 26V384M58 384H226M92 96H172" {...thin} strokeWidth="5" />
      <path d="M176 20V214M208 20V214" {...thin} />
      <path d="M178 118H206V212H178Z" fill={SAND} />
      <path d="M176 118H208" stroke={INK} strokeWidth="2.5" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M196 ${34 + i * 20}H208`} stroke={INK} strokeWidth="2" />)}
      <path d="M176 214L187 230H197L208 214M192 230V252M178 238H206" {...thin} />
      <circle cx="192" cy="268" r="4.5" fill={CLAY} />
      <path d="M158 344L148 372Q146 380 154 380H230Q238 380 236 372L226 344Z" fill={CLAY} opacity="0.28" />
      <path d="M176 284V304L148 372Q146 380 154 380H230Q238 380 236 372L208 304V284M170 284H214" {...thin} />
      <text x="234" y="72" fontWeight="700"><Formula>NaOH</Formula></text>
      <text x="234" y="98">0.150 mol/L</text>
      <text x="234" y="124">18.6 mL used</text>
      <text x="262" y="330" fontWeight="700"><Formula>H_2SO_4</Formula></text>
      <text x="262" y="356">25.0 mL</text>
      <text x="262" y="382" fontWeight="700" fill={CLAY}>c = ?</text>
    </Figure>
  );
}

/* Mississauga physics: 4.0 ohms in series with 6.0 and 3.0 in parallel. */
function Circuit() {
  return (
    <Figure h={360} label="Circuit diagram. A 12 volt battery feeds a 4.0 ohm resistor, then a 6.0 ohm and a 3.0 ohm resistor side by side.">
      <g {...thin} strokeWidth="3.5">
        <path d="M70 156V90H140M240 90H300M300 40V140M300 40H330M430 40H460M300 140H330M430 140H460M460 40V140M460 90H496V310H70V196" />
        <path d="M44 156H96M58 196H82" strokeWidth="5" />
        <path d={zigzag(140, 90, 100, 5, 14)} />
        <path d={zigzag(330, 40, 100, 5, 14)} />
      </g>
      <path d={zigzag(330, 140, 100, 5, 14)} fill="none" stroke={CLAY} strokeWidth="4.5" />
      <text x="112" y="182" fontWeight="700">12 V</text>
      <text x="190" y="62" textAnchor="middle">4.0 Ω</text>
      <text x="380" y="84" textAnchor="middle">6.0 Ω</text>
      <text x="380" y="184" textAnchor="middle" fontWeight="700" fill={CLAY}>3.0 Ω</text>
      <Arrow from={[340, 214]} to={[420, 214]} color={CLAY} />
      <text x="380" y="246" textAnchor="middle" fontWeight="700" fill={CLAY}>I = ?</text>
    </Figure>
  );
}

/* Mississauga math: the first rows of the theatre, one circle for each seat. */
function Theatre() {
  const rows = [20, 22, 24, 26, 28];
  return (
    <Figure h={300} label="A seating plan. The first row has 20 seats, and each row behind it has two more.">
      <path d="M150 24H350" stroke={INK} strokeWidth="6" />
      <text x="250" y="54" textAnchor="middle">Stage</text>
      {rows.map((n, r) =>
        Array.from({ length: n }, (_, i) => {
          const extra = i === 0 || i === n - 1;
          return (
            <circle
              key={`${r} ${i}`}
              cx={(250 + (i - (n - 1) / 2) * 13.6).toFixed(1)}
              cy={84 + r * 28}
              r="4.8"
              fill={r > 0 && extra ? CLAY : PAGE}
              stroke={r > 0 && extra ? CLAY : INK}
              strokeWidth="2"
            />
          );
        })
      )}
      {rows.map((n, r) => <text key={n} x="482" y={90 + r * 28} textAnchor="middle" fontWeight="700">{n}</text>)}
      <text x="250" y="238" textAnchor="middle" fontWeight="700">⋮</text>
      <text x="250" y="284" textAnchor="middle">Row 30 has 78.</text>
    </Figure>
  );
}

/* Markham chemistry: a zinc and silver cell. */
function GalvanicCell() {
  const beaker = (x: number, name: string, ion: string) => (
    <g key={name}>
      <path d={`M${x + 4} 262H${x + 172}V358H${x + 4}Z`} fill={SAND} />
      <path d={`M${x} 218V350Q${x} 362 ${x + 12} 362H${x + 164}Q${x + 176} 362 ${x + 176} 350V218`} {...thin} />
      <rect x={x + 58} y="142" width="34" height="184" fill={PAGE} stroke={INK} strokeWidth="3" />
      <text x={x + 75} y="182" textAnchor="middle" fontWeight="700">{name}</text>
      <text x={x + 88} y="392" textAnchor="middle"><Formula>{`1.0 mol/L ${ion}`}</Formula></text>
    </g>
  );
  return (
    <Figure label="A galvanic cell. A zinc electrode and a silver electrode stand in separate beakers, joined by a salt bridge and a voltmeter. Electrons flow from zinc to silver.">
      {beaker(24, "Zn", "Zn^{2+}")}
      {beaker(320, "Ag", "Ag^+")}
      <path d="M168 300V214Q168 196 186 196H334Q352 196 352 214V300M150 300V208Q150 178 180 178H340Q370 178 370 208V300M150 300H168M352 300H370" fill={PAGE} stroke={INK} strokeWidth="2.5" />
      <text x="260" y="224" textAnchor="middle" fontSize="16">salt bridge</text>
      <path d="M99 142V70H222M298 70H395V142" {...thin} />
      <circle cx="260" cy="70" r="38" fill={PAGE} stroke={INK} strokeWidth="3" />
      <text x="260" y="77" textAnchor="middle" fontWeight="700" fill={CLAY}>? V</text>
      <Arrow from={[124, 46]} to={[200, 46]} color={CLAY} />
      <text x="160" y="28" textAnchor="middle" fontWeight="700" fill={CLAY}><Formula>e^−</Formula></text>
    </Figure>
  );
}

/* Vaughan physics: the block before it reaches the spring, and at the furthest point. */
function Spring() {
  const row = (y: number, block: number, spring: number) => (
    <>
      <path d={`M20 ${y}H476V${y - 116}`} {...thin} strokeWidth="4" />
      <path d={zigzag(spring, y - 34, 474 - spring, 9, 19)} {...thin} />
      <path d={`M${spring} ${y - 60}V${y - 8}`} {...thin} strokeWidth="5" />
      <rect x={block} y={y - 66} width="78" height="64" fill={PAGE} stroke={INK} strokeWidth="3" />
    </>
  );
  return (
    <Figure h={360} label="A block slides toward a spring fixed to a wall. Below, the block has stopped and the spring is compressed by a distance x.">
      {row(140, 70, 262)}
      <text x="109" y="112" textAnchor="middle" fontSize="16">0.50 kg</text>
      <Arrow from={[158, 106]} to={[226, 106]} />
      <text x="192" y="84" textAnchor="middle">3.0 m/s</text>
      <Guide d="M262 146V352" />
      {row(312, 252, 332)}
      <text x="291" y="284" textAnchor="middle" fontSize="16">stopped</text>
      <Arrow from={[264, 338]} to={[330, 338]} color={CLAY} />
      <text x="344" y="344" fontWeight="700" fill={CLAY}>x = ?</text>
    </Figure>
  );
}

/* Vaughan math: y = x³ - 2x² - 5x + 6, with the parts below the axis in clay. */
function Inequality() {
  const f = (x: number) => x ** 3 - 2 * x * x - 5 * x + 6;
  const X = (x: number) => 222 + x * 64;
  const Y = (y: number) => 196 - y * 14;
  return (
    <Figure label="The graph of a cubic that crosses the x-axis in three places, marked with question marks. It is below the axis to the left of the first one, and between the other two.">
      <Axes d={`M14 196H506M${X(0)} 12V388`} />
      <Curve d={plot(f, -2, 1, X, Y)} />
      <Curve d={plot(f, 3, 3.79, X, Y)} />
      <Curve d={plot(f, -2.62, -2, X, Y)} color={CLAY} />
      <Curve d={plot(f, 1, 3, X, Y)} color={CLAY} />
      {[-2, 1, 3].map((x) => <Dot key={x} x={X(x)} y={196} />)}
      <g fontWeight="700" fontSize="22" fill={CLAY}>
        <text x={X(-2) + 12} y="226">?</text>
        <text x={X(1) - 12} y="226" textAnchor="end">?</text>
        <text x={X(3) + 12} y="226">?</text>
      </g>
      <text x={X(2.1)} y={Y(-4.06) + 32} textAnchor="middle" fontWeight="700">below the axis</text>
    </Figure>
  );
}

/* Toronto biology: the first codon is filled in, the way a worksheet starts you off. */
function Codons() {
  const dna = ["TAC", "GGT", "CTA", "ATT"];
  return (
    <Figure h={330} label="A strand of DNA reads TAC, GGT, CTA, ATT. The first codon is worked out: TAC becomes AUG, which is methionine. The other three are question marks.">
      {dna.map((codon, i) => {
        const x = 76 + i * 104;
        const known = i === 0;
        return (
          <g key={codon} textAnchor="middle">
            <rect x={x} y="16" width="96" height="50" fill={PAGE} stroke={INK} strokeWidth="3" />
            <text x={x + 48} y="50" fontSize="25" fontWeight="700" letterSpacing="5">{codon}</text>
            <Arrow from={[x + 48, 74]} to={[x + 48, 108]} width={3} />
            <rect x={x} y="116" width="96" height="50" fill={SAND} stroke={INK} strokeWidth="3" />
            <text x={x + 48} y="150" fontSize="25" fontWeight="700" letterSpacing={known ? 5 : 0} fill={known ? INK : CLAY}>{known ? "AUG" : "?"}</text>
            <Arrow from={[x + 48, 174]} to={[x + 48, 208]} width={3} />
            <circle cx={x + 48} cy="254" r="38" fill={known ? CLAY : PAGE} stroke={known ? CLAY : INK} strokeWidth="3" />
            <text x={x + 48} y="262" fontSize="22" fontWeight="700" fill={known ? PAGE : CLAY}>{known ? "Met" : "?"}</text>
          </g>
        );
      })}
      <text x="66" y="36" textAnchor="end">DNA</text>
      <text x="66" y="60" textAnchor="end">3′</text>
      <text x="504" y="48">5′</text>
      <text x="66" y="136" textAnchor="end">mRNA</text>
      <text x="66" y="160" textAnchor="end">5′</text>
      <text x="504" y="148">3′</text>
      <text x="282" y="322" textAnchor="middle">amino acids</text>
    </Figure>
  );
}

/* Mississauga biology: squares are male, circles are female, and the filled one has the condition. */
function Pedigree() {
  const child = (x: number, male: boolean, affected = false) => (
    <g key={x}>
      <path d={`M${x} 162V200`} {...thin} />
      {male
        ? <rect x={x - 28} y="200" width="56" height="56" fill={PAGE} stroke={INK} strokeWidth="3" />
        : <circle cx={x} cy="228" r="29" fill={affected ? CLAY : PAGE} stroke={affected ? CLAY : INK} strokeWidth="3" />}
    </g>
  );
  return (
    <Figure h={330} label="A pedigree. Two parents without the condition have four children: a son, a daughter who has the condition, another son and another daughter.">
      <path d="M198 76H322M260 76V162M110 162H410" {...thin} />
      <rect x="142" y="48" width="56" height="56" fill={PAGE} stroke={INK} strokeWidth="3" />
      <circle cx="350" cy="76" r="29" fill={PAGE} stroke={INK} strokeWidth="3" />
      <text x="170" y="34" textAnchor="middle">Father</text>
      <text x="350" y="34" textAnchor="middle">Mother</text>
      {child(110, true)}{child(210, false, true)}{child(310, true)}{child(410, false)}
      <text x="210" y="290" textAnchor="middle" fontWeight="700" fill={CLAY}>has the</text>
      <text x="210" y="312" textAnchor="middle" fontWeight="700" fill={CLAY}>condition</text>
    </Figure>
  );
}

export const exampleFigures = {
  EnergyLevels, Collision, Identity, Burette, Circuit, Theatre, GalvanicCell, Spring, Inequality, Codons, Pedigree
};

export type ExampleFigure = keyof typeof exampleFigures;

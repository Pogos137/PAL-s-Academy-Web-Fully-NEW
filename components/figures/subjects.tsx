import { Arrow, Axes, CLAY, Curve, Dot, Figure, Formula, Guide, INK, plot } from "@/components/figures/kit";

// The figure printed beside the worked example on each subject page. Every curve is
// plotted from its equation.

/* Chemistry: 1.98 mol of hydrogen to 0.500 mol of oxygen is very nearly 4 to 1. */
function LimitingReagent() {
  const H = ({ x, y }: { x: number; y: number }) => <circle cx={x} cy={y} r="13" fill="#FFFDF9" stroke={INK} strokeWidth="2.5" />;
  const O = ({ x, y }: { x: number; y: number }) => <circle cx={x} cy={y} r="22" fill={CLAY} stroke={INK} strokeWidth="2.5" />;
  const H2 = ({ x, y }: { x: number; y: number }) => (<><H x={x} y={y} /><H x={x + 24} y={y} /></>);
  const Water = ({ x, y }: { x: number; y: number }) => (<><H x={x - 23} y={y + 19} /><H x={x + 23} y={y + 19} /><O x={x} y={y} /></>);
  return (
    <Figure h={300} label="Four hydrogen molecules and one oxygen molecule react to make two water molecules, with two hydrogen molecules left over.">
      <H2 x={34} y={50} /><H2 x={118} y={76} /><H2 x={30} y={128} /><H2 x={120} y={158} />
      <O x={62} y={216} /><O x={102} y={216} />
      <Arrow from={[212, 134]} to={[292, 134]} />
      <Water x={372} y={62} /><Water x={458} y={112} />
      <H2 x={346} y={168} /><H2 x={432} y={206} />
      <text x="94" y="286" textAnchor="middle" fontWeight="700"><Formula>4 H_2 and 1 O_2</Formula></text>
      <text x="410" y="286" textAnchor="middle" fontWeight="700"><Formula>2 H_2O, with 2 H_2 left</Formula></text>
    </Figure>
  );
}

/* SCH4U: 25.0 mL of 0.10 mol/L ethanoic acid (Ka = 1.8e-5) with 0.10 mol/L NaOH. */
function titrationPh(vb: number) {
  const Ka = 1.8e-5;
  const total = 25 + vb;
  const acid = (0.1 * 25) / total;
  const na = (0.1 * vb) / total;
  // Charge balance: [Na+] + [H+] = [OH-] + [A-]. Solved for pH by bisection.
  let lo = 0;
  let hi = 14;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    const h = 10 ** -mid;
    if (na + h - 1e-14 / h - (acid * Ka) / (Ka + h) > 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}
function Titration() {
  const X = (v: number) => 64 + v * 8.6;
  const Y = (p: number) => 340 - p * 23;
  return (
    <Figure label="Titration curve for ethanoic acid with sodium hydroxide. The pH climbs slowly, jumps at the equivalence point at pH 8.72, then levels off.">
      <Axes d={`M64 14V340H504`} />
      {[0, 7, 14].map((p) => <text key={p} x="50" y={Y(p) + 6} textAnchor="end">{p}</text>)}
      <text x="22" y="180" textAnchor="middle" transform="rotate(-90 22 180)">pH</text>
      {[0, 25, 50].map((v) => <text key={v} x={X(v)} y="366" textAnchor="middle">{v}</text>)}
      <text x="284" y="392" textAnchor="middle">NaOH added (mL)</text>
      <Guide d={`M64 ${Y(8.72)}H${X(25)}V340`} />
      <Curve d={plot(titrationPh, 0, 50, X, Y, 400)} />
      <Dot x={X(0)} y={Y(titrationPh(0))} />
      <text x={X(0) + 18} y={Y(titrationPh(0)) + 26} fontWeight="700">pH = ?</text>
      <Dot x={X(25)} y={Y(8.72)} color={INK} />
      <text x={X(25) + 18} y={Y(8.72) + 8} fontWeight="700">Equivalence point</text>
      <text x={X(25) + 18} y={Y(8.72) + 32}>pH 8.72</text>
    </Figure>
  );
}

/* Physics: 8.0 m/s to rest in 5.0 m takes 1.25 s, a slope of -6.4 m/s². */
function Braking() {
  const X = (t: number) => 72 + t * 290;
  const Y = (v: number) => 332 - v * 32;
  return (
    <Figure label="Velocity against time for a cyclist braking from 8.0 metres per second to a stop. The area under the line is the 5.0 metre stopping distance.">
      <path d={`M${X(0)} ${Y(8)}L${X(1.25)} ${Y(0)}H${X(0)}Z`} fill="#ECE5D6" />
      <Axes d="M72 24V332H500" />
      <Curve d={`M${X(0)} ${Y(8)}L${X(1.25)} ${Y(0)}`} color={CLAY} />
      <text x="60" y={Y(8) + 6} textAnchor="end">8.0</text>
      <text x="60" y={Y(0) + 6} textAnchor="end">0</text>
      <text x="24" y="180" textAnchor="middle" transform="rotate(-90 24 180)">Velocity (m/s)</text>
      <text x="284" y="382" textAnchor="middle">Time (s)</text>
      <text x={X(0.36)} y={Y(2.3)} textAnchor="middle" fontWeight="700">Area = 5.0 m</text>
      <text x={X(0.72)} y={Y(4.6)} fontWeight="700">Slope = acceleration</text>
      <Dot x={X(0)} y={Y(8)} /><Dot x={X(1.25)} y={Y(0)} />
    </Figure>
  );
}

/* SPH4U: a car on a flat curve, seen from behind. Friction is the only sideways force. */
function FlatCurve() {
  return (
    <Figure label="Free-body diagram of a car on a flat curve. The normal force points up, gravity points down, and friction points sideways toward the centre of the curve.">
      <path d="M20 270H500" stroke={INK} strokeWidth="3" />
      <Guide d="M34 214H176" />
      <text x="34" y="246">To the centre</text>
      <g stroke={INK} strokeWidth="3">
        <rect x="232" y="234" width="30" height="36" rx="6" fill={INK} />
        <rect x="358" y="234" width="30" height="36" rx="6" fill={INK} />
        <path d="M238 176L256 126H364L382 176Z" fill="#FFFDF9" />
        <rect x="222" y="174" width="176" height="68" rx="12" fill="#FFFDF9" />
        <path d="M236 200H262M358 200H384" stroke={CLAY} strokeWidth="9" />
      </g>
      <Arrow from={[310, 198]} to={[310, 34]} />
      <Arrow from={[310, 198]} to={[310, 372]} />
      <Arrow from={[310, 198]} to={[150, 198]} color={CLAY} width={5.5} />
      <circle cx="310" cy="198" r="6" fill={INK} />
      <text x="326" y="52" fontWeight="700">Normal force</text>
      <text x="326" y="360" fontWeight="700">Gravity</text>
      <text x="150" y="180" textAnchor="middle" fontWeight="700">Friction</text>
    </Figure>
  );
}

/* Biology: two carriers of cystic fibrosis. */
function Punnett() {
  const cells: [string, string, string][] = [["F F", "#FFFDF9", "Not a carrier"], ["F f", "#F0DDD1", "Carrier"], ["F f", "#F0DDD1", "Carrier"], ["f f", CLAY, "Has CF"]];
  return (
    <Figure label="Punnett square for two parents who both carry the cystic fibrosis allele. One child in four has no copy, two in four are carriers and one in four has cystic fibrosis.">
      <text x="310" y="24" textAnchor="middle" fontWeight="700">Parent 1: Ff</text>
      <text x="40" y="224" textAnchor="middle" fontWeight="700" transform="rotate(-90 40 224)">Parent 2: Ff</text>
      {["F", "f"].map((a, i) => (
        <g key={a} fontSize="26" fontWeight="700" textAnchor="middle">
          <text x={225 + i * 170} y="64">{a}</text>
          <text x="104" y={164 + i * 150}>{a}</text>
        </g>
      ))}
      {cells.map(([g, fill, name], i) => {
        const x = 140 + (i % 2) * 170;
        const y = 80 + Math.floor(i / 2) * 150;
        const ink = fill === CLAY ? "#FFFDF9" : INK;
        return (
          <g key={i} textAnchor="middle">
            <rect x={x} y={y} width="170" height="150" fill={fill} stroke={INK} strokeWidth="3" />
            <text x={x + 85} y={y + 76} fontSize="40" fontWeight="700" fill={ink}>{g}</text>
            <text x={x + 85} y={y + 114} fill={ink}>{name}</text>
          </g>
        );
      })}
    </Figure>
  );
}

/* SBI4U: the inner mitochondrial membrane with complex IV blocked. */
function ElectronTransport() {
  const box = (x: number, label: string, blocked = false) => (
    <g key={label}>
      <rect x={x} y="136" width="66" height="104" rx="20" fill={blocked ? CLAY : "#FFFDF9"} stroke={INK} strokeWidth="3" />
      <text x={x + 33} y="196" textAnchor="middle" fontWeight="700" fontSize="22" fill={blocked ? "#FFFDF9" : INK}>{label}</text>
    </g>
  );
  return (
    <Figure label="The electron transport chain in the inner mitochondrial membrane. Cyanide blocks complex IV, so electrons back up and the pumps before it stop.">
      <text x="16" y="34">Intermembrane space</text>
      <text x="16" y="376">Matrix</text>
      <rect x="0" y="158" width="520" height="60" fill={INK} opacity="0.16" />
      {box(20, "I")}{box(142, "III")}{box(264, "IV", true)}
      <g>
        <path d="M414 150h48v84h-48z" fill="#FFFDF9" stroke={INK} strokeWidth="3" />
        <circle cx="438" cy="268" r="38" fill="#FFFDF9" stroke={INK} strokeWidth="3" />
        <text x="438" y="274" textAnchor="middle" fontWeight="700" fontSize="16">ATP</text>
      </g>
      <path d="M86 188H142" stroke={INK} strokeWidth="4" strokeDasharray="2 8" />
      <path d="M208 188H264" stroke={INK} strokeWidth="4" strokeDasharray="2 8" />
      <text x="175" y="272" textAnchor="middle">Electrons back up</text>
      <Arrow from={[53, 126]} to={[53, 66]} />
      <Arrow from={[175, 126]} to={[175, 66]} />
      <text x="114" y="86" textAnchor="middle"><Formula>H^+</Formula></text>
      <path d="M279 74L315 110M315 74L279 110" stroke={CLAY} strokeWidth="7" />
      <text x="297" y="306" textAnchor="middle" fontWeight="700">Cyanide</text>
      <Arrow from={[297, 286]} to={[297, 246]} color={CLAY} />
      <text x="438" y="340" textAnchor="middle">ATP synthase</text>
      <text x="438" y="128" textAnchor="middle"><Formula>H^+ runs out</Formula></text>
    </Figure>
  );
}

/* Math: h = -5t² + 20t + 1.5. */
function Ball() {
  const f = (t: number) => -5 * t * t + 20 * t + 1.5;
  const X = (t: number) => 62 + t * 104;
  const Y = (v: number) => 336 - v * 13;
  return (
    <Figure label="Height of a ball against time. It leaves the hand at 1.5 metres and peaks at 21.5 metres after 2 seconds.">
      <Axes d="M62 20V336H504" />
      <Guide d={`M62 ${Y(21.5)}H${X(2)}V336`} />
      <Curve d={plot(f, 0, 4.0736, X, Y)} />
      <Dot x={X(2)} y={Y(21.5)} />
      <text x={X(2) + 16} y={Y(21.5) - 6} fontWeight="700">Highest point</text>
      <Dot x={X(0)} y={Y(1.5)} color={INK} />
      <text x="50" y={Y(21.5) + 6} textAnchor="end" fontWeight="700">?</text>
      {[0, 1, 2, 3, 4].map((t) => <text key={t} x={X(t)} y="362" textAnchor="middle">{t}</text>)}
      <text x="278" y="392" textAnchor="middle">Time (s)</text>
      <text x="22" y="190" textAnchor="middle" transform="rotate(-90 22 190)">Height (m)</text>
    </Figure>
  );
}

/* MCV4U: surface area of an open box holding 4000 cm³, A = x² + 16000/x. */
function OpenBox() {
  const f = (x: number) => x * x + 16000 / x;
  const X = (x: number) => 62 + (x - 5) * 11.4;
  const Y = (a: number) => 340 - (a - 900) * 0.155;
  return (
    <Figure label="Surface area of an open box against the length of its base. The area is lowest when the base is 20 centimetres, where the tangent is flat.">
      <Axes d="M62 20V340H504" />
      <Guide d={`M${X(20)} ${Y(1200)}V340`} />
      <Curve d={plot(f, 5.95, 42, X, Y)} />
      <path d={`M${X(20) - 82} ${Y(1200)}H${X(20) + 82}`} stroke={CLAY} strokeWidth="4" />
      <Dot x={X(20)} y={Y(1200)} />
      <text x={X(20)} y={Y(1200) - 20} textAnchor="middle" fontWeight="700">Slope = 0</text>
      {[10, 20, 30, 40].map((x) => <text key={x} x={X(x)} y="366" textAnchor="middle" fontWeight={x === 20 ? 700 : 400}>{x}</text>)}
      <text x="284" y="394" textAnchor="middle">Side of the base (cm)</text>
      <text x="28" y="180" textAnchor="middle" transform="rotate(-90 28 180)">Cardboard used (cm²)</text>
      {/* No lid, so the two far walls show inside. */}
      <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round" fill="#FFFDF9" transform="translate(300 26)">
        <path d="M0 40L64 12V59.35Z" fill="#D8CEB9" />
        <path d="M64 12L150 34L86 66L64 59.35Z" fill="#ECE5D6" />
        <path d="M0 40V88L86 116V66Z" />
        <path d="M86 66V116L150 84V34Z" />
      </g>
    </Figure>
  );
}

/* MHF4U: y = log₂x + log₂(x - 2) meets y = 3 at x = 4. */
function LogEquation() {
  const f = (x: number) => Math.log2(x) + Math.log2(x - 2);
  const X = (x: number) => 130 + x * 44;
  const Y = (y: number) => 216 - y * 34;
  return (
    <Figure label="The graph of log base 2 of x plus log base 2 of x minus 2. It only exists to the right of x equals 2 and reaches a height of 3 at x equals 4.">
      <rect x="0" y="14" width={X(2)} height="372" fill={INK} opacity="0.1" />
      <path d={`M10 ${Y(0)}H510M${X(0)} 14V386`} stroke={INK} strokeWidth="2.5" />
      <Guide d={`M${X(2)} 14V386`} />
      <path d={`M10 ${Y(3)}H510`} stroke={INK} strokeWidth="2.5" opacity="0.55" />
      <Curve d={plot(f, 2.0145, 8.4, X, Y, 300)} />
      <Dot x={X(4)} y={Y(3)} />
      <text x={X(4) + 16} y={Y(3) + 28} fontWeight="700">x = 4</text>
      <circle cx={X(-2)} cy={Y(3)} r="9" fill="none" stroke={CLAY} strokeWidth="3.5" />
      <text x={X(-2)} y={Y(3) - 20} textAnchor="middle" fontWeight="700">x = −2?</text>
      <text x="500" y={Y(3) - 12} textAnchor="end">y = 3</text>
      <text x="65" y="318" textAnchor="middle">No graph</text>
      <text x="65" y="340" textAnchor="middle">here</text>
      <text x={X(2) - 10} y={Y(0) + 24} textAnchor="end">2</text>
    </Figure>
  );
}

/* MDM4U: committees of 4 chosen from 6 students and 5 teachers, 330 in all. */
function Committee() {
  const ways = [5, 60, 150, 100, 15];
  const Y = (n: number) => 326 - n * 1.78;
  return (
    <Figure label="Bar chart of how many of the 330 possible committees have 0, 1, 2, 3 or 4 students: 5, 60, 150, 100 and 15.">
      <path d="M30 326H500" stroke={INK} strokeWidth="2.5" />
      {ways.map((n, k) => (
        <g key={k} textAnchor="middle">
          <rect x={46 + k * 90} y={Y(n)} width="68" height={326 - Y(n)} fill={k === 2 ? CLAY : INK} />
          <text x={80 + k * 90} y={Y(n) - 10} fontWeight="700">{n}</text>
          <text x={80 + k * 90} y="352" fontWeight={k === 2 ? 700 : 400}>{k}</text>
        </g>
      ))}
      <text x="265" y="386" textAnchor="middle">Students on the committee</text>
    </Figure>
  );
}

/* Computer science: the loop starts at 1 and skips the first number. */
function Trace() {
  return (
    <div role="img" aria-label="A Python function that counts numbers above a limit, with the start of its loop highlighted. It prints 2.">
      <pre className="scrollbar-hide overflow-x-auto border-y border-ink-300 py-4 font-mono text-[0.84rem] leading-7 max-[389px]:text-[0.75rem] sm:text-[0.95rem] md:text-[0.78rem] lg:text-[0.95rem]">
        {"def count_above(nums, limit):\n    count = 0\n    for i in range("}
        <span className="rounded-sm bg-clay-600 px-1 font-bold text-paper">1</span>
        {", len(nums)):\n        if nums[i] > limit:\n            count += 1\n    return count\n\nnums = [9, 4, 7, 8]\nprint(count_above(nums, 5))"}
      </pre>
      <p className="mt-3">It prints 2.</p>
    </div>
  );
}

/* French: the past participle agrees with a direct object that comes before it. */
function Agreement() {
  return (
    <Figure h={250} label="The sentence La lettre que j'ai écrite. An arrow runs from the extra letter e on écrite back to la lettre.">
      <g fontSize="34" fontWeight="700">
        <text x="14" y="168">La lettre</text>
        <text x="180" y="168" fontWeight="400">que j’ai</text>
        <text x="326" y="168">écrit<tspan fill={CLAY}>e</tspan></text>
      </g>
      <path d="M418 128C400 34 130 24 92 118" fill="none" stroke={CLAY} strokeWidth="4.5" />
      <path d="M86 132L81 112L101 117Z" fill={CLAY} />
      <text x="82" y="204" textAnchor="middle">feminine,</text>
      <text x="82" y="228" textAnchor="middle">singular</text>
      <text x="374" y="204" textAnchor="middle">so it takes</text>
      <text x="374" y="228" textAnchor="middle">an e</text>
    </Figure>
  );
}

/* University chemistry: first-order decay with k = 0.0231 per minute. */
function HalfLife() {
  const f = (t: number) => 100 * Math.exp(-0.0231 * t);
  const X = (t: number) => 74 + t * 3.45;
  const Y = (p: number) => 336 - p * 3;
  return (
    <Figure label="First-order decay. The amount left halves every 30 minutes: 50 percent at 30 minutes and 25 percent at 60.">
      <Axes d="M74 20V336H506" />
      <Guide d={`M74 ${Y(50)}H${X(30)}V336`} />
      <Guide d={`M74 ${Y(25)}H${X(60)}V336`} />
      <Curve d={plot(f, 0, 122, X, Y)} />
      <Dot x={X(30)} y={Y(50)} color={INK} />
      <Dot x={X(60)} y={Y(25)} />
      {[100, 50, 25].map((p) => <text key={p} x="62" y={Y(p) + 6} textAnchor="end">{p}%</text>)}
      {[0, 30, 60, 90, 120].map((t) => <text key={t} x={X(t)} y="362" textAnchor="middle">{t}</text>)}
      <text x={X(60) + 14} y={Y(25) - 12} fontWeight="700">Two half-lives</text>
      <text x="290" y="392" textAnchor="middle">Time (min)</text>
    </Figure>
  );
}

/* Science: a Bohr-Rutherford diagram of magnesium to complete, with the first shell done. */
function BohrRutherford() {
  return (
    <Figure h={392} label="An unfinished Bohr-Rutherford diagram of magnesium. The first of its three shells has 2 electrons. The protons, the neutrons and the other two shells are question marks.">
      {[82, 128, 174].map((r) => <circle key={r} cx="260" cy="196" r={r} fill="none" stroke={INK} strokeWidth="2.5" />)}
      <circle cx="260" cy="114" r="8.5" fill={INK} />
      <circle cx="260" cy="278" r="8.5" fill={INK} />
      <circle cx="260" cy="196" r="46" fill="#ECE5D6" stroke={INK} strokeWidth="3" />
      <g textAnchor="middle" fontWeight="700" fontSize="20">
        <text x="260" y="190"><tspan fill={CLAY}>?</tspan><Formula> p^+</Formula></text>
        <text x="260" y="215"><tspan fill={CLAY}>?</tspan><Formula> n^0</Formula></text>
        {[388, 434].map((x) => (
          <g key={x}>
            <circle cx={x} cy="196" r="16" fill="#FFFDF9" />
            <text x={x} y="204" fontSize="24" fill={CLAY}>?</text>
          </g>
        ))}
      </g>
      <text x="16" y="34" fontWeight="700" fontSize="26">Mg</text>
    </Figure>
  );
}

/* University math: y = xeˣ. The area from 0 to 1 turns out to equal the dashed 1 by 1 square. */
function AreaUnder() {
  const f = (x: number) => x * Math.exp(x);
  const X = (x: number) => 66 + x * 356;
  const Y = (y: number) => 336 - y * 98;
  return (
    <Figure label="The curve y equals x times e to the x, with the area under it shaded from 0 to 1. A dashed square, 1 by 1, is drawn for scale.">
      <path d={`${plot(f, 0, 1, X, Y)}V336Z`} fill={CLAY} opacity="0.26" />
      <Axes d="M66 14V336H506" />
      <Guide d={`M66 ${Y(1)}H${X(1)}`} />
      <Curve d={plot(f, 0, 1.1, X, Y)} />
      <path d={`M${X(1)} ${Y(f(1))}V336`} stroke={CLAY} strokeWidth="4.5" />
      <text x={X(0.76)} y={Y(0.42)} textAnchor="middle" fontWeight="700" fontSize="22">A = ?</text>
      <text x={X(0.78)} y={Y(2.3)} textAnchor="end" fontWeight="700"><Formula>y = xe^x</Formula></text>
      <text x="54" y={Y(1) + 6} textAnchor="end">1</text>
      <text x={X(0)} y="362" textAnchor="middle">0</text>
      <text x={X(1)} y="362" textAnchor="middle">1</text>
      <text x={X(0.02) + 6} y={Y(1) - 10}>1 by 1 square</text>
    </Figure>
  );
}

/* University physics: the ball at the top of the ramp, and rolling along the floor. */
function RollingBall() {
  const ball = (x: number, y: number, turn: number) => (
    <g transform={`rotate(${turn} ${x} ${y})`}>
      <circle cx={x} cy={y} r="30" fill="#FFFDF9" stroke={INK} strokeWidth="3.5" />
      <path d={`M${x} ${y}V${y - 30}`} stroke={INK} strokeWidth="3.5" />
      <circle cx={x} cy={y} r="4.5" fill={INK} />
    </g>
  );
  return (
    <Figure h={326} label="A ball at the top of a ramp 0.70 metres high, and the same ball rolling along the floor at the bottom.">
      <path d="M86 92L336 290H86Z" fill="#ECE5D6" stroke={INK} strokeWidth="3" />
      <path d="M20 290H506" stroke={INK} strokeWidth="4" />
      {ball(134, 91, 0)}
      <path d="M150 45A48 48 0 0 1 181 80" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M184 92L174 78L189 75Z" fill={INK} />
      {ball(388, 258, 130)}
      <Arrow from={[428, 258]} to={[502, 258]} color={CLAY} width={5.5} />
      <text x="464" y="236" textAnchor="middle" fontWeight="700" fill={CLAY}>v = ?</text>
      <path d="M58 92V288M48 92H68M48 288H68" fill="none" stroke={INK} strokeWidth="2.5" />
      <text x="38" y="190" textAnchor="middle" transform="rotate(-90 38 190)">0.70 m</text>
      <text x="196" y="66">starts at rest</text>
    </Figure>
  );
}

export const subjectFigures = {
  LimitingReagent, Titration, Braking, FlatCurve, Punnett, ElectronTransport, Ball, OpenBox, LogEquation,
  Committee, Trace, Agreement, HalfLife, BohrRutherford, AreaUnder, RollingBall
};

export type SubjectFigure = keyof typeof subjectFigures;

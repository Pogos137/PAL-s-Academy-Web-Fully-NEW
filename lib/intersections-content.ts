import type { ExampleFigure } from "@/components/figures/examples";
import type { SubjectKey } from "@/lib/courses";
import type { WorkedQuestion } from "@/lib/worked-questions";

// /tutoring/<city>/<subject>. Only pairs that people actually search for get a page.
//
// Search engines skip pages that reprint one another, so everything here is written
// for this page alone, including the worked example, and at least 65% of the text has
// to be found nowhere else on the site. Keep it about our lessons. Nothing about
// university admissions, program requirements or other schools' rules.

export type Intersection = {
  citySlug: string;
  city: string;
  /** Last part of the URL. */
  subject: string;
  /** The matching page under /subjects. */
  subjectSlug: string;
  subjectName: string;
  /** Which book from the homepage pile this page belongs to. */
  book: SubjectKey;
  metaTitle: string;
  metaDescription: string;
  /** Defaults to "<Subject> tutoring in <City>". */
  h1?: string;
  intro: string;
  question: WorkedQuestion;
  figure: ExampleFigure;
};

export const intersections: Intersection[] = [
  {
    citySlug: "toronto",
    city: "Toronto",
    subject: "chemistry",
    subjectSlug: "chemistry-tutoring",
    subjectName: "Chemistry",
    book: "chemistry",
    metaTitle: "Chemistry Tutor in Toronto | SCH3U and SCH4U",
    metaDescription:
      "Chemistry tutoring for Toronto students in SCH3U, SCH4U and first-year university. Online lessons, one-on-one or in a small group. Call (437) 777-4828.",
    intro:
      "Online chemistry lessons for students in Toronto, North York, Scarborough and Etobicoke: SCH3U, SCH4U and first-year university.",
    question: {
      course: "SCH4U",
      topic: "Hess's law",
      question:
        "Burning carbon to CO₂ releases 393.5 kJ/mol. Burning CO to CO₂ releases 283.0 kJ/mol. What is the enthalpy change when carbon burns only as far as CO?",
      steps: [
        {
          math: "C + O_{2} → CO_{2}   −393.5 kJ",
          text: "Keep this equation as it is."
        },
        {
          math: "CO_{2} → CO + @f{1}{2}O_{2}   +283.0 kJ",
          text: "Reverse the second equation, which changes its sign."
        },
        {
          math: "C + @f{1}{2}O_{2} → CO",
          text: "Add the two. The CO₂ cancels, and so does half of the O₂."
        },
        { math: "Δ*H* = −393.5 + 283.0 = −110.5 kJ", text: "Add the enthalpies the same way." }
      ],
      answer: "−110.5 kJ for each mole of CO",
      watch:
        "Reversing the equation and leaving the sign alone, which gives −676.5 kJ."
    },
    figure: "EnergyLevels"
  },
  {
    citySlug: "toronto",
    city: "Toronto",
    subject: "physics",
    subjectSlug: "physics-tutoring",
    subjectName: "Physics",
    book: "physics",
    metaTitle: "Physics Tutoring in Toronto | SPH3U, SPH4U",
    metaDescription:
      "Physics tutoring and small physics classes for Toronto students in SPH3U, SPH4U and first-year university. Online, 60 minutes a week. (437) 777-4828.",
    intro:
      "Online physics tutors for students in Toronto, Scarborough, North York and Etobicoke. SPH3U, SPH4U and first-year university, one-on-one or in a physics class of three or four.",
    question: {
      course: "SPH4U",
      topic: "a collision in two dimensions",
      question:
        "A 1500 kg car heading east at 20 m/s hits a 2000 kg van heading north at 15 m/s, and they lock together. What is their velocity right after the collision?",
      steps: [
        {
          math: "*p*_{E} = 1500 × 20 = 30 000 kg·m/s",
          text: "Momentum is conserved in each direction. Only the car is moving east."
        },
        { math: "*p*_{N} = 2000 × 15 = 30 000 kg·m/s", text: "Only the van is moving north." },
        {
          math: "*p* = @r{30 000^{2} + 30 000^{2}} = 42 400 kg·m/s",
          text: "The two are at right angles, so use the Pythagorean theorem."
        },
        { math: "*v* = @f{42 400}{3500} = 12 m/s", text: "After the crash, the total mass is 3500 kg." },
        {
          math: "tan *θ* = @f{30 000}{30 000},  *θ* = 45°",
          text: "The direction comes from the two parts of the momentum."
        }
      ],
      answer: "12 m/s, 45° north of east",
      watch:
        "Combining the speeds, 20 and 15, instead of the momenta."
    },
    figure: "Collision"
  },
  {
    citySlug: "toronto",
    city: "Toronto",
    subject: "math",
    subjectSlug: "math-tutoring",
    subjectName: "Math",
    book: "math",
    metaTitle: "Math Tutor in Toronto | Grade 9 to University",
    metaDescription:
      "Math tutoring for Toronto students: MTH1W, MPM2D, MCR3U, MHF4U, MCV4U and first-year calculus. Online, one-on-one or small group. (437) 777-4828.",
    intro:
      "Online math tutors for students in Toronto, North York, Scarborough and Etobicoke, from Grade 9 to first-year university.",
    question: {
      course: "MHF4U",
      topic: "a trig identity",
      question: "Prove that `@f{sin 2*x*}{1 + cos 2*x*} = tan *x*`.",
      steps: [
        { math: "@f{sin 2*x*}{1 + cos 2*x*}", text: "Start with the more complicated side." },
        {
          math: "= @f{2 sin *x* cos *x*}{1 + (2 cos^{2} *x* − 1)}",
          text: "Replace both double angles."
        },
        { math: "= @f{2 sin *x* cos *x*}{2 cos^{2} *x*}", text: "The 1 and the −1 cancel." },
        { math: "= @f{sin *x*}{cos *x*} = tan *x*", text: "Divide the top and bottom by `2 cos *x*`." }
      ],
      answer: "The left side equals `tan *x*`, so the identity is true",
      watch:
        "Moving terms across the equals sign. Work on one side only."
    },
    figure: "Identity"
  },
  {
    citySlug: "mississauga",
    city: "Mississauga",
    subject: "chemistry",
    subjectSlug: "chemistry-tutoring",
    subjectName: "Chemistry",
    book: "chemistry",
    metaTitle: "Chemistry Tutor in Mississauga | SCH3U, SCH4U",
    metaDescription:
      "Chemistry tutoring for Mississauga students in Grade 10 science, SCH3U, SCH4U and first-year university. Online, 60 minutes a week. (437) 777-4828.",
    intro:
      "Online chemistry lessons for Mississauga students, from Grade 9 and 10 science to SCH4U and first-year university.",
    question: {
      course: "SCH3U",
      topic: "a titration",
      question:
        "It takes 18.6 mL of 0.150 mol/L sodium hydroxide to neutralize 25.0 mL of sulfuric acid. What is the concentration of the acid?",
      steps: [
        {
          math: "H_{2}SO_{4} + 2 NaOH → Na_{2}SO_{4} + 2 H_{2}O",
          text: "Each H₂SO₄ needs two NaOH."
        },
        { math: "*n*(NaOH) = 0.150 × 0.0186 = 0.00279 mol", text: "Change millilitres to litres first." },
        {
          math: "*n*(H_{2}SO_{4}) = @f{0.00279}{2} = 0.001395 mol",
          text: "Half as many moles of acid as base."
        },
        { math: "*c* = @f{0.001395}{0.0250} = 0.0558 mol/L", text: "Divide by the volume of the acid." }
      ],
      answer: "0.0558 mol/L",
      watch:
        "Using `*c*_{1}*V*_{1} = *c*_{2}*V*_{2}`. It ignores the 2 in the equation, so the answer comes out twice as big."
    },
    figure: "Burette"
  },
  {
    citySlug: "mississauga",
    city: "Mississauga",
    subject: "physics",
    subjectSlug: "physics-tutoring",
    subjectName: "Physics",
    book: "physics",
    metaTitle: "Physics Tutors in Mississauga | SPH3U, SPH4U",
    metaDescription:
      "Physics tutors for Mississauga students in SPH3U, SPH4U and first-year physics. Online, one-on-one or in a small group. Call (437) 777-4828.",
    h1: "Physics tutors in Mississauga",
    intro:
      "Online lessons with a physics tutor for Mississauga students in SPH3U, SPH4U and first-year university.",
    question: {
      course: "SPH3U",
      topic: "a mixed circuit",
      question:
        "A 4.0 Ω resistor is in series with two resistors in parallel, 6.0 Ω and 3.0 Ω. The battery is 12 V. How much current goes through the 3.0 Ω resistor?",
      steps: [
        {
          math: "*R*_{p} = @f{6.0 × 3.0}{6.0 + 3.0} = 2.0 Ω",
          text: "Combine the parallel pair first."
        },
        { math: "*R*_{T} = 4.0 + 2.0 = 6.0 Ω", text: "The rest is in series, so add." },
        {
          math: "*I* = @f{12 V}{6.0 Ω} = 2.0 A",
          text: "This is the current leaving the battery."
        },
        { math: "*V*_{p} = 2.0 × 2.0 = 4.0 V", text: "Both parallel resistors have this voltage across them." },
        {
          math: "*I*_{3} = @f{4.0 V}{3.0 Ω} = 1.3 A",
          text: "The 6.0 Ω resistor carries the other 0.7 A."
        }
      ],
      answer: "1.3 A",
      watch:
        "Putting the full 12 V across the 3.0 Ω resistor. The 4.0 Ω resistor has already used 8 V."
    },
    figure: "Circuit"
  },
  {
    citySlug: "mississauga",
    city: "Mississauga",
    subject: "math",
    subjectSlug: "math-tutoring",
    subjectName: "Math",
    book: "math",
    metaTitle: "Math Tutor in Mississauga | MHF4U, MCV4U",
    metaDescription:
      "Math tutoring for Mississauga students, Grade 9 to 12 and first-year calculus. A weekly program with one tutor, online. Call (437) 777-4828.",
    intro:
      "A weekly online math program for Mississauga students, from Grade 9 to MCV4U and first-year calculus.",
    question: {
      course: "MCR3U",
      topic: "an arithmetic series",
      question:
        "The first row of a theatre has 20 seats. Every row after it has 2 more than the row in front. There are 30 rows. How many seats are there altogether?",
      steps: [
        {
          math: "20,  22,  24,  …",
          text: "An arithmetic sequence with `*a* = 20` and `*d* = 2`."
        },
        { math: "*t*_{30} = 20 + (30 − 1)(2) = 78", text: "Find the last row. The 2 has been added 29 times." },
        {
          math: "*S*_{30} = @f{30}{2}(20 + 78)",
          text: "Use the series formula to add all 30 rows."
        },
        { math: "*S*_{30} = 15 × 98 = 1470", text: "15 pairs of rows, with 98 seats in each pair." }
      ],
      answer: "1470 seats",
      watch:
        "Multiplying the 2 by 30 instead of 29."
    },
    figure: "Theatre"
  },
  {
    citySlug: "markham",
    city: "Markham",
    subject: "chemistry",
    subjectSlug: "chemistry-tutoring",
    subjectName: "Chemistry",
    book: "chemistry",
    metaTitle: "Chemistry Tutor in Markham | SCH3U, SCH4U",
    metaDescription:
      "Chemistry tutoring for Markham students in SCH3U, SCH4U and first-year university. Online, one-on-one or in a small group. Call (437) 777-4828.",
    intro:
      "Online chemistry tutoring for Markham students taking SCH3U, SCH4U or a first-year university course.",
    question: {
      course: "SCH4U",
      topic: "standard cell potential",
      question:
        "A galvanic cell has a zinc electrode in 1.0 mol/L Zn²⁺ and a silver electrode in 1.0 mol/L Ag⁺. What is its standard cell potential?",
      steps: [
        {
          math: "Ag^{+} + e^{−} → Ag   +0.80 V",
          text: "Silver has the higher reduction potential, so silver ions are reduced at the cathode."
        },
        { math: "Zn → Zn^{2+} + 2 e^{−}", text: "Zinc, at −0.76 V, is oxidized at the anode." },
        {
          math: "2 Ag^{+} + Zn → 2 Ag + Zn^{2+}",
          text: "Double the silver equation so the electrons match."
        },
        {
          math: "*E*° = 0.80 − (−0.76) = 1.56 V",
          text: "Cathode minus anode."
        }
      ],
      answer: "1.56 V",
      watch: "Doubling the 0.80 V as well, which gives 2.36 V."
    },
    figure: "GalvanicCell"
  },
  {
    citySlug: "vaughan",
    city: "Vaughan",
    subject: "physics",
    subjectSlug: "physics-tutoring",
    subjectName: "Physics",
    book: "physics",
    metaTitle: "Physics Tutor in Vaughan | SPH3U, SPH4U",
    metaDescription:
      "Physics tutoring for Vaughan students in SPH3U, SPH4U and first-year university. Online, one-on-one or in a small group. Call (437) 777-4828.",
    intro:
      "Online physics lessons for students in Woodbridge, Maple, Thornhill and the rest of Vaughan. SPH3U, SPH4U and first-year university.",
    question: {
      course: "SPH4U",
      topic: "energy in a spring",
      question:
        "A 0.50 kg block slides at 3.0 m/s across a frictionless floor into a spring with `*k* = 200 N/m`. How far does the spring compress?",
      steps: [
        { math: "*E*_{k} = @f{1}{2}(0.50)(3.0)^{2} = 2.25 J", text: "Before contact, all of the energy is in the motion." },
        {
          math: "@f{1}{2}*kx*^{2} = 2.25 J",
          text: "When the block stops, the spring holds all of it."
        },
        { math: "*x*^{2} = @f{2(2.25)}{200} = 0.0225 m^{2}", text: "Rearrange for `*x*^{2}`." },
        { math: "*x* = 0.15 m", text: "Take the square root." }
      ],
      answer: "0.15 m, or 15 cm",
      watch:
        "Using `*F* = *kx*` with the block's weight. Use energy, because the spring's force isn't constant."
    },
    figure: "Spring"
  },
  {
    citySlug: "vaughan",
    city: "Vaughan",
    subject: "math",
    subjectSlug: "math-tutoring",
    subjectName: "Math",
    book: "math",
    metaTitle: "Math Tutor in Vaughan | Grade 9 to University",
    metaDescription:
      "Math tutors for students in Vaughan and York Region, Grade 9 to first-year calculus. Online, one-on-one or in a small group. Call (437) 777-4828.",
    intro:
      "Online math tutors for students in Vaughan and York Region, from Grade 9 to first-year university.",
    question: {
      course: "MHF4U",
      topic: "a polynomial inequality",
      question: "Solve `*x*^{3} − 2*x*^{2} − 5*x* + 6 ≤ 0`.",
      steps: [
        {
          math: "*f*(1) = 1 − 2 − 5 + 6 = 0",
          text: "Try the factors of 6. This one works, so `*x* − 1` is a factor."
        },
        { math: "(*x* − 1)(*x*^{2} − *x* − 6) ≤ 0", text: "Divide by `*x* − 1`." },
        { math: "(*x* − 1)(*x* − 3)(*x* + 2) ≤ 0", text: "The graph crosses the axis at 1, 3 and −2." },
        {
          math: "*x* ≤ −2  or  1 ≤ *x* ≤ 3",
          text: "Test a number in each section. The graph is below the axis in these two."
        }
      ],
      answer: "`*x* ≤ −2` or `1 ≤ *x* ≤ 3`",
      watch: "Stopping at the three zeros. They only mark where the sections begin and end."
    },
    figure: "Inequality"
  },
  {
    citySlug: "toronto",
    city: "Toronto",
    subject: "biology",
    subjectSlug: "biology-tutoring",
    subjectName: "Biology",
    book: "biology",
    metaTitle: "Biology Tutor in Toronto | SBI3U and SBI4U",
    metaDescription:
      "Online biology tutors for Toronto students in SBI3U, SBI4U and first-year biology, one-on-one or in a group of three or four. Call (437) 777-4828.",
    intro:
      "Online biology lessons for students in Toronto, North York, Scarborough and Etobicoke, from SBI3U to first-year university.",
    question: {
      course: "SBI4U",
      topic: "transcription and translation",
      question:
        "A DNA template strand reads 3′-TAC GGT CTA ATT-5′. What is the mRNA, and which amino acids does it code for?",
      steps: [
        {
          math: "5′-AUG CCA GAU UAA-3′",
          text: "Pair each DNA base. RNA has U instead of T, so A pairs with U."
        },
        { math: "AUG = methionine", text: "This is the start codon." },
        { math: "CCA = proline,  GAU = aspartic acid", text: "Read the rest three letters at a time." },
        { math: "UAA = stop", text: "A stop codon ends the chain and adds no amino acid." }
      ],
      answer: "AUG CCA GAU UAA, which codes for Met, Pro and Asp",
      watch: "Looking up TAC in the codon table. The table is for mRNA."
    },
    figure: "Codons"
  },
  {
    citySlug: "mississauga",
    city: "Mississauga",
    subject: "biology",
    subjectSlug: "biology-tutoring",
    subjectName: "Biology",
    book: "biology",
    metaTitle: "Biology Tutor in Mississauga | SBI3U, SBI4U",
    metaDescription:
      "Biology tutoring for Mississauga students in Grade 11, Grade 12 and first-year university. Online, 60 minutes a week. Call (437) 777-4828.",
    intro:
      "Weekly online biology lessons for Mississauga students in SBI3U, SBI4U and first-year university.",
    question: {
      course: "SBI3U",
      topic: "reading a pedigree",
      question:
        "Neither parent has a condition, but one of their daughters does. Is the allele dominant or recessive? Is it on the X chromosome?",
      steps: [
        { text: "A dominant allele would show in the parent who passed it on. Neither parent has the condition, so it is recessive." },
        { text: "If it were on the X chromosome, the daughter would need one copy from each parent." },
        { text: "Her father has only one X. If it carried the allele, he would have the condition." },
        { text: "He doesn't, so the allele isn't on the X. Both parents are carriers." }
      ],
      answer: "Recessive, and not on the X chromosome",
      watch: "Calling it sex-linked because only a daughter has it. Check her father first."
    },
    figure: "Pedigree"
  }
];

export const intersectionPath = (x: Intersection) => `/tutoring/${x.citySlug}/${x.subject}`;

export function getIntersection(citySlug: string, subject: string): Intersection | undefined {
  return intersections.find((x) => x.citySlug === citySlug && x.subject === subject);
}

export const intersectionParams = intersections.map((x) => ({ city: x.citySlug, subject: x.subject }));

export const intersectionsForCity = (citySlug: string) => intersections.filter((x) => x.citySlug === citySlug);

export const intersectionsForSubjectSlug = (slug: string) => intersections.filter((x) => x.subjectSlug === slug);

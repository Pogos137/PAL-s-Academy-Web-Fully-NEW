import type { CoverDesign } from "@/components/books/CoverArt";
import type { SubjectFigure } from "@/components/figures/subjects";
import type { SubjectKey } from "@/lib/courses";
import type { WorkedQuestion } from "@/lib/worked-questions";

// Everything on /subjects/<slug>. One entry per page.
//
// Ground rules: no prices, no grade guarantees, no claims about how many students or
// tutors we have. Nothing about university admissions, prerequisites or which course
// to choose: people should get that from their school or the official source. Unit
// names follow the Ontario curriculum documents. Keep it to facts, one sentence each:
// what the course covers, not how we teach it.
// Text can use [links](/path) and `equations` (see components/ui/InlineLinks.tsx).
//
// Each search term belongs to one page: general terms ("chemistry tutor") to the
// subject page, course codes ("SCH4U") to the course page, and anything with a city
// in it to /tutoring. Don't put a city in a title here, except on the first-year
// university pages, which have no city version.

export type Unit = { name: string; text: string };

export type CourseOutline = {
  code?: string;
  name: string;
  /** Set when the course has a page of its own. */
  href?: string;
  text?: string;
  units?: Unit[];
};

export type SubjectContent = {
  slug: string;
  /** Used in links and breadcrumbs, e.g. "SCH4U Chemistry". */
  name: string;
  /** The subject on its own, e.g. "Chemistry". City pages use it. */
  subject: string;
  serviceType: string;
  /** Which book from the homepage pile this page belongs to. Sets the cover colour. */
  book: SubjectKey;
  /** The drawing on the cover, when it isn't the subject's usual one. */
  art?: CoverDesign;
  figure: SubjectFigure;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  coursesHeading: string;
  courses: CourseOutline[];
  question: WorkedQuestion;
  related: { label: string; href: string }[];
};

export const subjects: SubjectContent[] = [
  {
    slug: "chemistry-tutoring",
    name: "Chemistry",
    subject: "Chemistry",
    serviceType: "Chemistry tutoring",
    book: "chemistry",
    figure: "LimitingReagent",
    metaTitle: "Online Chemistry Tutor in Ontario | SCH3U",
    metaDescription:
      "Online chemistry tutoring for Ontario students in SCH3U, SCH4U and first-year university. One-on-one or small group, 60 minutes a week. (437) 777-4828.",
    h1: "Chemistry tutoring for Grade 11 to first-year university",
    intro:
      "Online lessons for Ontario students in SCH3U, SCH4U and first-year chemistry, one-on-one or in a small group.",
    coursesHeading: "Chemistry courses we tutor",
    courses: [
      {
        code: "SCH3U",
        name: "Grade 11 Chemistry",
        units: [
          {
            name: "Matter, chemical trends and bonding",
            text: "Periodic trends, naming compounds and Lewis structures."
          },
          {
            name: "Chemical reactions",
            text: "Predicting products and balancing equations."
          },
          {
            name: "Quantities in chemical reactions",
            text: "Moles, limiting reagents and percent yield."
          },
          {
            name: "Solutions and solubility",
            text: "Concentration, dilution, precipitates, acids, bases and titration."
          },
          { name: "Gases and atmospheric chemistry", text: "The gas laws, and stoichiometry with gases." }
        ]
      },
      {
        code: "SCH4U",
        name: "Grade 12 Chemistry",
        href: "/subjects/sch4u-chemistry-tutoring",
        text: "Organic, structure and bonding, energy and rates, equilibrium, and electrochemistry."
      },
      {
        name: "First-year university chemistry",
        href: "/subjects/university-chemistry-tutoring",
        text: "General chemistry and introductory organic."
      },
      {
        name: "Grade 9 and 10 Science",
        href: "/subjects/science-tutoring",
        text: "Biology, chemistry, physics and earth science in SNC1W and SNC2D."
      }
    ],
    question: {
      course: "SCH3U",
      topic: "limiting reagents",
      question:
        "4.00 g of hydrogen gas reacts with 16.0 g of oxygen gas. How much water forms, and what is left over?",
      steps: [
        {
          math: "2 H_{2} + O_{2} → 2 H_{2}O",
          text: "Balance the equation."
        },
        {
          math: "*n*(H_{2}) = @f{4.00 g}{2.02 g/mol} = 1.98 mol",
          text: "Convert both masses to moles."
        },
        {
          math: "*n*(O_{2}) = @f{16.0 g}{32.00 g/mol} = 0.500 mol",
          text: "Oxygen gas is O₂, so use 32.00 g/mol."
        },
        {
          math: "0.500 × 2 = 1.00 mol H_{2}",
          text: "The oxygen can only use 1.00 mol of hydrogen, so it runs out first."
        },
        {
          math: "*m*(H_{2}O) = 1.00 × 18.02 = 18.0 g",
          text: "0.98 mol of hydrogen, about 2.0 g, is left."
        }
      ],
      answer: "18.0 g of water, with about 2.0 g of hydrogen left",
      watch:
        "Assuming the smaller mass runs out first."
    },
    related: [
      { label: "Biology", href: "/subjects/biology-tutoring" },
      { label: "Physics", href: "/subjects/physics-tutoring" }
    ]
  },
  {
    slug: "science-tutoring",
    name: "Science",
    subject: "Science",
    serviceType: "Grade 9 and 10 science tutoring",
    book: "chemistry",
    art: "science",
    figure: "BohrRutherford",
    metaTitle: "Science Tutor | Grade 9 and 10, SNC1W, SNC2D",
    metaDescription:
      "Online science tutoring for Grade 9 and 10 students in Toronto and the GTA: biology, chemistry, physics and earth science. Call (437) 777-4828.",
    h1: "Science tutoring for Grade 9 and 10",
    intro:
      "Online lessons in SNC1W and SNC2D for students in Toronto and the GTA, one-on-one or in a small group.",
    coursesHeading: "Science courses we tutor",
    courses: [
      {
        code: "SNC1W",
        name: "Grade 9 Science",
        units: [
          { name: "Ecosystems and climate change", text: "Cycles of matter, the flow of energy, photosynthesis and human impact." },
          { name: "The nature of matter", text: "Atoms, the periodic table, elements and compounds." },
          { name: "Electricity", text: "Static charge, current, voltage, resistance and circuits." },
          { name: "Space exploration", text: "The Sun, the solar system and the universe." }
        ]
      },
      {
        code: "SNC2D",
        name: "Grade 10 Science",
        units: [
          { name: "Tissues, organs and systems", text: "Cell division, specialized cells and organ systems." },
          { name: "Chemical reactions", text: "Naming compounds, balancing equations, acids and bases." },
          { name: "Climate change", text: "The greenhouse effect, and how heat moves through air and water." },
          { name: "Light and optics", text: "Reflection, refraction, mirrors and lenses." }
        ]
      }
    ],
    question: {
      course: "SNC1W",
      topic: "a Bohr-Rutherford diagram",
      question:
        "An atom of magnesium has an atomic number of 12 and a mass number of 24. Complete its Bohr-Rutherford diagram.",
      steps: [
        { math: "12 protons", text: "The atomic number is the number of protons." },
        { math: "24 − 12 = 12 neutrons", text: "The mass number counts protons and neutrons together." },
        { math: "12 electrons", text: "An atom is neutral, so it has as many electrons as protons." },
        { math: "2,  8,  2", text: "Fill the shells from the inside. The first holds 2 and the second holds 8, which leaves 2." }
      ],
      answer: "12 protons and 12 neutrons, with electrons in shells of 2, 8 and 2",
      watch: "Drawing 24 neutrons. Subtract the protons first."
    },
    related: [
      { label: "Chemistry", href: "/subjects/chemistry-tutoring" },
      { label: "Physics", href: "/subjects/physics-tutoring" },
      { label: "Biology", href: "/subjects/biology-tutoring" },
      { label: "Grade 9 and 10 math", href: "/subjects/math-tutoring" }
    ]
  },
  {
    slug: "sch4u-chemistry-tutoring",
    name: "SCH4U Chemistry",
    subject: "SCH4U Chemistry",
    serviceType: "SCH4U Grade 12 chemistry tutoring",
    book: "chemistry",
    figure: "Titration",
    metaTitle: "SCH4U Tutor | Grade 12 Chemistry",
    metaDescription:
      "SCH4U tutoring online for Grade 12 chemistry: organic, energy and rates, equilibrium, acids and bases, and electrochemistry. Call (437) 777-4828.",
    h1: "SCH4U tutoring for Grade 12 chemistry",
    intro:
      "Online lessons for Grade 12 chemistry, one-on-one or in a small group.",
    coursesHeading: "The five SCH4U units",
    courses: [
      {
        code: "SCH4U",
        name: "Grade 12 Chemistry, University Preparation",
        units: [
          {
            name: "Organic chemistry",
            text: "Naming, functional groups and reactions."
          },
          {
            name: "Structure and properties of matter",
            text: "Quantum numbers, electron configurations, molecular shapes and the forces between molecules."
          },
          {
            name: "Energy changes and rates of reaction",
            text: "Calorimetry, Hess's law, enthalpies of formation and rate laws."
          },
          {
            name: "Chemical systems and equilibrium",
            text: "ICE tables, Le Châtelier's principle, `*K*_{a}` and `*K*_{b}`, buffers, titration curves and `*K*_{sp}`."
          },
          {
            name: "Electrochemistry",
            text: "Balancing redox reactions, galvanic cells and standard cell potentials."
          }
        ]
      }
    ],
    question: {
      course: "SCH4U",
      topic: "the pH of a weak acid",
      question: "What is the pH of a 0.10 mol/L solution of ethanoic acid? Its `*K*_{a}` is `1.8 × 10^{−5}`.",
      steps: [
        {
          math: "CH_{3}COOH ⇌ H^{+} + CH_{3}COO^{−}",
          text: "A weak acid only partly splits up, so treat this as an equilibrium question."
        },
        {
          math: "*K*_{a} = @f{*x*^{2}}{0.10 − *x*} = 1.8 × 10^{−5}",
          text: "From the ICE table, `*x*` is the concentration of both ions."
        },
        {
          math: "*x*^{2} ≈ (0.10)(1.8 × 10^{−5})",
          text: "`*x*` is tiny beside 0.10, so leave it out of the bottom."
        },
        {
          math: "*x* = 1.34 × 10^{−3} mol/L",
          text: "That is 1.3% of 0.10, so leaving it out was fair."
        },
        {
          math: "pH = −log(1.34 × 10^{−3}) = 2.87",
          text: "Two decimal places, because `*K*_{a}` has two significant digits."
        }
      ],
      answer: "pH = 2.87",
      watch:
        "Taking the log of 0.10 right away. That only works for a strong acid."
    },
    related: [
      { label: "Grade 11 and university chemistry", href: "/subjects/chemistry-tutoring" },
      { label: "SPH4U Physics", href: "/subjects/sph4u-physics-tutoring" },
      { label: "SBI4U Biology", href: "/subjects/sbi4u-biology-tutoring" },
      { label: "SCH4U, SPH4U and SBI4U compared", href: "/subjects/sch4u-vs-sph4u-vs-sbi4u" }
    ]
  },
  {
    slug: "university-chemistry-tutoring",
    name: "University chemistry",
    subject: "University chemistry",
    serviceType: "First-year university chemistry tutoring",
    book: "chemistry",
    figure: "HalfLife",
    metaTitle: "University Chemistry Tutor in Toronto",
    metaDescription:
      "First-year university chemistry tutoring online: general chemistry, introductory organic, and chemistry and math prep before first year. (437) 777-4828.",
    h1: "First-year university chemistry tutoring",
    intro:
      "Online lessons in general and introductory organic chemistry for university students in Toronto and the GTA.",
    coursesHeading: "What we cover",
    courses: [
      {
        name: "General chemistry",
        text: "Bonding and molecular orbitals, thermodynamics, kinetics, equilibrium, acids and bases, and electrochemistry."
      },
      {
        name: "Introductory organic chemistry",
        text: "Naming, stereochemistry, acid and base strength, substitution and elimination mechanisms, and reading spectra."
      },
      {
        name: "Chemistry and math prep before first year",
        text: "Moles, equilibrium, organic naming, derivatives and logarithms."
      }
    ],
    question: {
      course: "First-year chemistry",
      topic: "first-order kinetics",
      question:
        "A first-order reaction has a rate constant of 0.0231 min⁻¹. What fraction of the reactant is left after 60 minutes?",
      steps: [
        {
          math: "*t*_{1/2} = @f{ln 2}{*k*} = @f{0.693}{0.0231} = 30.0 min",
          text: "In a first-order reaction the half-life is constant."
        },
        {
          math: "60 min = 2 half-lives",
          text: "Divide the time by the half-life."
        },
        { math: "@f{1}{2} × @f{1}{2} = @f{1}{4}", text: "Half is left after 30 minutes, and half of that after 60." },
        {
          math: "@f{[A]}{[A]_{0}} = *e*^{−(0.0231)(60)} = 0.25",
          text: "The integrated rate law gives the same answer."
        }
      ],
      answer: "One quarter, or 25%",
      watch:
        "Using the half-life shortcut for a zero-order or second-order reaction."
    },
    related: [
      { label: "University math", href: "/subjects/university-math-tutoring" },
      { label: "University physics", href: "/subjects/university-physics-tutoring" },
      { label: "SCH4U Chemistry", href: "/subjects/sch4u-chemistry-tutoring" }
    ]
  },
  {
    slug: "physics-tutoring",
    name: "Physics",
    subject: "Physics",
    serviceType: "Physics tutoring",
    book: "physics",
    figure: "Braking",
    metaTitle: "Online Physics Tutor in Ontario | SPH3U",
    metaDescription:
      "Online physics tutoring and small-group physics classes for Ontario students in SPH3U, SPH4U and first-year university. Call (437) 777-4828.",
    h1: "Physics tutoring for Grade 11 to first-year university",
    intro:
      "Online lessons for Ontario students in SPH3U, SPH4U and first-year physics, one-on-one or in a small group.",
    coursesHeading: "Physics courses we tutor",
    courses: [
      {
        code: "SPH3U",
        name: "Grade 11 Physics",
        units: [
          {
            name: "Kinematics",
            text: "Motion graphs, the five equations of motion, and projectiles."
          },
          { name: "Forces", text: "Free-body diagrams, Newton's laws and friction." },
          { name: "Energy and society", text: "Work, energy, power, heat and nuclear energy." },
          { name: "Waves and sound", text: "Interference, standing waves and resonance." },
          { name: "Electricity and magnetism", text: "Series and parallel circuits, magnetic fields and transformers." }
        ]
      },
      {
        code: "SPH4U",
        name: "Grade 12 Physics",
        href: "/subjects/sph4u-physics-tutoring",
        text: "Dynamics, energy and momentum, fields, the wave nature of light, and modern physics."
      },
      {
        name: "First-year university physics",
        href: "/subjects/university-physics-tutoring",
        text: "Mechanics, waves, electricity and magnetism, with or without calculus."
      }
    ],
    question: {
      course: "SPH3U",
      topic: "motion with constant acceleration",
      question: "A cyclist moving at 8.0 m/s brakes to a stop in 5.0 m. What is the acceleration?",
      steps: [
        {
          math: "*v*_{1} = 8.0 m/s,  *v*_{2} = 0,  Δ*d* = 5.0 m",
          text: "“To a stop” means the final velocity is zero."
        },
        {
          math: "*v*_{2}^{2} = *v*_{1}^{2} + 2*a*Δ*d*",
          text: "Time isn't given, so use the equation without it."
        },
        { math: "0 = (8.0)^{2} + 2*a*(5.0)", text: "Put the numbers in, then solve for `*a*`." },
        {
          math: "*a* = @f{−64}{10} = −6.4 m/s^{2}",
          text: "The negative sign means the acceleration points backward."
        }
      ],
      answer: "6.4 m/s² [backward]",
      watch:
        "Dropping the negative sign or leaving out the direction."
    },
    related: [
      { label: "Math", href: "/subjects/math-tutoring" },
      { label: "Grade 9 and 10 science", href: "/subjects/science-tutoring" }
    ]
  },
  {
    slug: "university-physics-tutoring",
    name: "University physics",
    subject: "University physics",
    serviceType: "First-year university physics tutoring",
    book: "physics",
    figure: "RollingBall",
    metaTitle: "University Physics Tutor in Toronto",
    metaDescription:
      "First-year university physics tutoring online for Toronto and GTA students: mechanics, waves, electricity and magnetism. Call (437) 777-4828.",
    h1: "First-year university physics tutoring",
    intro:
      "Online lessons for university students in Toronto and the GTA, in physics with or without calculus.",
    coursesHeading: "What we cover",
    courses: [
      { name: "Mechanics", text: "Vectors, Newton's laws, energy, momentum, torque and rotation." },
      { name: "Waves", text: "Simple harmonic motion, sound, standing waves and interference." },
      {
        name: "Electricity and magnetism",
        text: "Electric fields and potential, Gauss's law, circuits, magnetic forces and induction."
      }
    ],
    question: {
      course: "First-year physics",
      topic: "rolling without slipping",
      question:
        "A solid ball starts from rest and rolls down a ramp 0.70 m high without slipping. How fast is it moving at the bottom?",
      steps: [
        {
          math: "*mgh* = @f{1}{2}*mv*^{2} + @f{1}{2}*Iω*^{2}",
          text: "The energy goes into moving and into spinning."
        },
        {
          math: "*I* = @f{2}{5}*mr*^{2},  *ω* = @f{*v*}{*r*}",
          text: "The first is for a solid sphere. The second is what “without slipping” means."
        },
        { math: "*mgh* = @f{1}{2}*mv*^{2} + @f{1}{5}*mv*^{2} = @f{7}{10}*mv*^{2}", text: "The radius cancels, and then so does the mass." },
        { math: "*v*^{2} = @f{10*gh*}{7} = @f{10(9.8)(0.70)}{7} = 9.8", text: "Solve for `*v*^{2}`." },
        { math: "*v* = 3.1 m/s", text: "Take the square root." }
      ],
      answer: "3.1 m/s",
      watch: "Leaving out the spin, which gives 3.7 m/s. That is a block sliding without friction."
    },
    related: [
      { label: "University math", href: "/subjects/university-math-tutoring" },
      { label: "University chemistry", href: "/subjects/university-chemistry-tutoring" },
      { label: "Grade 11 and 12 physics", href: "/subjects/physics-tutoring" }
    ]
  },
  {
    slug: "sph4u-physics-tutoring",
    name: "SPH4U Physics",
    subject: "SPH4U Physics",
    serviceType: "SPH4U Grade 12 physics tutoring",
    book: "physics",
    figure: "FlatCurve",
    metaTitle: "SPH4U Tutor | Grade 12 Physics",
    metaDescription:
      "SPH4U tutoring online for Grade 12 physics: dynamics, energy and momentum, fields, light and modern physics. One-on-one or small group. (437) 777-4828.",
    h1: "SPH4U tutoring for Grade 12 physics",
    intro:
      "Online lessons for Grade 12 physics, one-on-one or in a small group.",
    coursesHeading: "The five SPH4U units",
    courses: [
      {
        code: "SPH4U",
        name: "Grade 12 Physics, University Preparation",
        units: [
          { name: "Dynamics", text: "Inclines, connected objects and circular motion." },
          {
            name: "Energy and momentum",
            text: "Springs, conservation of energy, and collisions in two dimensions."
          },
          {
            name: "Gravitational, electric and magnetic fields",
            text: "Orbits, Coulomb's law, charges moving between plates, and the right-hand rule."
          },
          { name: "The wave nature of light", text: "Double slits, thin films and diffraction gratings." },
          {
            name: "Quantum mechanics and special relativity",
            text: "Time dilation, the photoelectric effect and matter waves."
          }
        ]
      }
    ],
    question: {
      course: "SPH4U",
      topic: "circular motion",
      question:
        "A car takes a flat curve with a radius of 45 m. The coefficient of static friction is 0.80. How fast can it go without sliding?",
      steps: [
        { math: "*F*_{N} = *mg*", text: "The road is flat, so the vertical forces balance." },
        {
          math: "*F*_{f} = *μ*_{s}*mg*",
          text: "At the top speed, static friction is at its maximum."
        },
        {
          math: "*μ*_{s}*mg* = @f{*mv*^{2}}{*r*}",
          text: "Friction is the centripetal force. The mass cancels."
        },
        {
          math: "*v* = @r{*μ*_{s}*gr*} = @r{(0.80)(9.8)(45)}",
          text: "Solve for the speed, then put the numbers in."
        },
        {
          math: "*v* = 19 m/s",
          text: "That is 68 km/h."
        }
      ],
      answer: "19 m/s, or about 68 km/h",
      watch:
        "Drawing a separate centripetal force. Friction is already doing that job."
    },
    related: [
      { label: "Grade 11 and university physics", href: "/subjects/physics-tutoring" },
      { label: "MCV4U Calculus and Vectors", href: "/subjects/calculus-vectors-tutoring" },
      { label: "SCH4U Chemistry", href: "/subjects/sch4u-chemistry-tutoring" },
      { label: "SCH4U, SPH4U and SBI4U compared", href: "/subjects/sch4u-vs-sph4u-vs-sbi4u" }
    ]
  },
  {
    slug: "biology-tutoring",
    name: "Biology",
    subject: "Biology",
    serviceType: "Biology tutoring",
    book: "biology",
    figure: "Punnett",
    metaTitle: "Online Biology Tutor in Ontario | SBI3U",
    metaDescription:
      "Online biology tutoring for Ontario students in SBI3U, SBI4U and first-year university: genetics, evolution, physiology and metabolism. (437) 777-4828.",
    h1: "Biology tutoring for Grade 11 to first-year university",
    intro:
      "Online lessons for Ontario students in SBI3U, SBI4U and first-year biology, one-on-one or in a small group.",
    coursesHeading: "Biology courses we tutor",
    courses: [
      {
        code: "SBI3U",
        name: "Grade 11 Biology",
        units: [
          {
            name: "Diversity of living things",
            text: "Classification keys, viruses, bacteria and protists."
          },
          { name: "Evolution", text: "Natural selection, common ancestry and how new species form." },
          {
            name: "Genetic processes",
            text: "Meiosis, Punnett squares, pedigrees and sex-linked traits."
          },
          {
            name: "Animals: structure and function",
            text: "Digestion, breathing and circulation."
          },
          {
            name: "Plants: anatomy, growth and function",
            text: "Plant tissues, transport, and responses to light and gravity."
          }
        ]
      },
      {
        code: "SBI4U",
        name: "Grade 12 Biology",
        href: "/subjects/sbi4u-biology-tutoring",
        text: "Biochemistry, metabolic processes, molecular genetics, homeostasis and population dynamics."
      },
      {
        name: "First-year university biology",
        text: "Cell biology, genetics, physiology and introductory biochemistry."
      }
    ],
    question: {
      course: "SBI3U",
      topic: "carriers and probability",
      question:
        "Cystic fibrosis is a recessive condition. Two parents are both carriers. What is the chance their child has it? If the child doesn't have it, what is the chance they are a carrier?",
      steps: [
        { math: "Ff × Ff", text: "Each carrier has one copy of each allele." },
        { math: "FF,  Ff,  Ff,  ff", text: "The Punnett square gives four equally likely results." },
        { math: "@f{1}{4}", text: "Only ff has cystic fibrosis." },
        {
          math: "@f{2}{3}",
          text: "The child isn't ff, so three results are left. Two of them are Ff."
        }
      ],
      answer: "1 in 4, then 2 in 3",
      watch:
        "Answering one half for the second part. Once ff is ruled out, divide by three."
    },
    related: [
      { label: "Chemistry", href: "/subjects/chemistry-tutoring" },
      { label: "Grade 9 and 10 science", href: "/subjects/science-tutoring" }
    ]
  },
  {
    slug: "sbi4u-biology-tutoring",
    name: "SBI4U Biology",
    subject: "SBI4U Biology",
    serviceType: "SBI4U Grade 12 biology tutoring",
    book: "biology",
    figure: "ElectronTransport",
    metaTitle: "SBI4U Tutor | Grade 12 Biology",
    metaDescription:
      "SBI4U tutoring online for Grade 12 biology: biochemistry, metabolism, molecular genetics, homeostasis and populations. Call (437) 777-4828.",
    h1: "SBI4U tutoring for Grade 12 biology",
    intro:
      "Online lessons for Grade 12 biology, one-on-one or in a small group.",
    coursesHeading: "The five SBI4U units",
    courses: [
      {
        code: "SBI4U",
        name: "Grade 12 Biology, University Preparation",
        units: [
          { name: "Biochemistry", text: "Macromolecules, functional groups, enzymes and membrane transport." },
          {
            name: "Metabolic processes",
            text: "Cellular respiration and photosynthesis."
          },
          {
            name: "Molecular genetics",
            text: "Replication, transcription, translation, mutations and gene control."
          },
          {
            name: "Homeostasis",
            text: "The nervous, endocrine and excretory systems, and feedback loops."
          },
          {
            name: "Population dynamics",
            text: "Growth models, carrying capacity and interactions between species."
          }
        ]
      }
    ],
    question: {
      course: "SBI4U",
      topic: "the electron transport chain",
      question: "Cyanide binds to complex IV of the electron transport chain. Explain why the mitochondrion stops making ATP.",
      steps: [
        { text: "Complex IV passes electrons to oxygen. Cyanide blocks this." },
        { text: "The carriers before it can't pass on their electrons, so the chain stops." },
        {
          text: "The complexes stop pumping H⁺ into the intermembrane space."
        },
        { text: "The H⁺ gradient runs down, so ATP synthase stops." },
        {
          text: "NADH can't be turned back into NAD⁺, so pyruvate oxidation and the Krebs cycle stop too."
        }
      ],
      answer: "No electron flow, so no H⁺ gradient, so no ATP from ATP synthase",
      watch:
        "Writing “cyanide stops ATP synthase”. The marks are for the steps in between."
    },
    related: [
      { label: "Grade 11 and university biology", href: "/subjects/biology-tutoring" },
      { label: "SCH4U Chemistry", href: "/subjects/sch4u-chemistry-tutoring" },
      { label: "MDM4U Data Management", href: "/subjects/data-management-tutoring" },
      { label: "SCH4U, SPH4U and SBI4U compared", href: "/subjects/sch4u-vs-sph4u-vs-sbi4u" }
    ]
  },
  {
    slug: "math-tutoring",
    name: "Math",
    subject: "Math",
    serviceType: "Math tutoring",
    book: "math",
    figure: "Ball",
    metaTitle: "Online Math Tutor in Ontario | Grade 9 to 12",
    metaDescription:
      "Online math tutoring for Ontario students in MTH1W, MPM2D, MCR3U and Grade 12 math. One-on-one or in a small group. Call (437) 777-4828.",
    h1: "Math tutoring for Grade 9 to first-year university",
    intro:
      "Online lessons for Ontario students, from Grade 9 math to first-year calculus, one-on-one or in a small group.",
    coursesHeading: "Math courses we tutor",
    courses: [
      {
        code: "MTH1W",
        name: "Grade 9 Mathematics",
        text: "Number, algebra, linear relations, data, geometry and financial literacy, with practice for the EQAO test."
      },
      {
        code: "MPM2D",
        name: "Grade 10 Principles of Mathematics",
        units: [
          { name: "Quadratic relations", text: "Factoring, completing the square and the quadratic formula." },
          { name: "Analytic geometry", text: "Systems of equations, midpoints, lengths and proofs with coordinates." },
          { name: "Trigonometry", text: "Similar triangles, and the sine and cosine laws." }
        ]
      },
      {
        code: "MCR3U",
        name: "Grade 11 Functions",
        units: [
          { name: "Characteristics of functions", text: "Domain, range, inverses and transformations." },
          { name: "Exponential functions", text: "Exponent rules, growth and decay." },
          { name: "Discrete functions", text: "Sequences, series and compound interest." },
          { name: "Trigonometric functions", text: "Special angles, identities and sine graphs." }
        ]
      },
      {
        code: "MHF4U",
        name: "Grade 12 Advanced Functions",
        href: "/subjects/advanced-functions-tutoring",
        text: "Polynomial, rational, logarithmic and trigonometric functions."
      },
      {
        code: "MCV4U",
        name: "Grade 12 Calculus and Vectors",
        href: "/subjects/calculus-vectors-tutoring",
        text: "Derivatives, and lines and planes in three dimensions."
      },
      {
        code: "MDM4U",
        name: "Grade 12 Data Management",
        href: "/subjects/data-management-tutoring",
        text: "Counting, probability, distributions and a data project."
      },
      {
        name: "First-year university math",
        href: "/subjects/university-math-tutoring",
        text: "Calculus, linear algebra and statistics."
      }
    ],
    question: {
      course: "MPM2D",
      topic: "completing the square",
      question:
        "A ball is thrown so that its height in metres after `*t*` seconds is `*h* = −5*t*^{2} + 20*t* + 1.5`. What is its greatest height, and when does it get there?",
      steps: [
        {
          math: "*h* = −5(*t*^{2} − 4*t*) + 1.5",
          text: "Take −5 out of the first two terms."
        },
        {
          math: "*h* = −5(*t*^{2} − 4*t* + 4 − 4) + 1.5",
          text: "Half of 4 is 2, and 2 squared is 4. Add it and take it away."
        },
        {
          math: "*h* = −5(*t* − 2)^{2} + 20 + 1.5",
          text: "The −4 is multiplied by −5 as it leaves the brackets."
        },
        {
          math: "*h* = −5(*t* − 2)^{2} + 21.5",
          text: "The squared part is zero when `*t* = 2`, which gives the greatest height."
        }
      ],
      answer: "21.5 m, after 2 seconds",
      watch:
        "Moving the −4 out without multiplying it by −5."
    },
    related: [
      { label: "Computer science", href: "/subjects/computer-science-tutoring" },
      { label: "Grade 9 and 10 science", href: "/subjects/science-tutoring" }
    ]
  },
  {
    slug: "university-math-tutoring",
    name: "University math",
    subject: "University math",
    serviceType: "First-year university math tutoring",
    book: "math",
    figure: "AreaUnder",
    metaTitle: "University Math Tutor in Toronto | Calculus",
    metaDescription:
      "First-year university math tutoring online for Toronto and GTA students: calculus, linear algebra and statistics. Call (437) 777-4828.",
    h1: "First-year university math tutoring",
    intro:
      "Online calculus and linear algebra lessons for university students in Toronto and the GTA, one-on-one or in a small group.",
    coursesHeading: "What we cover",
    courses: [
      { name: "Calculus", text: "Limits, derivatives, integration techniques, sequences and series." },
      { name: "Linear algebra", text: "Systems of equations, matrices, determinants, vector spaces and eigenvalues." },
      {
        name: "Statistics",
        href: "/subjects/data-management-tutoring",
        text: "Hypothesis tests, confidence intervals and regression."
      }
    ],
    question: {
      course: "First-year calculus",
      topic: "integration by parts",
      question: "Find the area under `*y* = *xe*^{*x*}` from `*x* = 0` to `*x* = 1`.",
      steps: [
        { math: "*A* = @i{0}{1}*xe*^{*x*} *dx*", text: "A product of two different kinds of function usually needs integration by parts." },
        {
          math: "*u* = *x*,  *dv* = *e*^{*x*} *dx*",
          text: "Pick `*u* = *x*`, because its derivative is just 1. Then `*v* = *e*^{*x*}`."
        },
        { math: "*A* = *uv* − @i{}{}*v* *du*", text: "The formula for integration by parts." },
        { math: "*A* = (1)*e*^{1} − (0)*e*^{0} − @i{0}{1}*e*^{*x*} *dx*", text: "Put the limits into `*uv*`. The second part is zero." },
        { math: "*A* = *e* − (*e* − 1) = 1", text: "The integral that is left is `*e* − 1`." }
      ],
      answer: "Exactly 1",
      watch: "Picking `*u* = *e*^{*x*}`. That leaves a harder integral."
    },
    related: [
      { label: "University physics", href: "/subjects/university-physics-tutoring" },
      { label: "University chemistry", href: "/subjects/university-chemistry-tutoring" },
      { label: "MCV4U Calculus and Vectors", href: "/subjects/calculus-vectors-tutoring" }
    ]
  },
  {
    slug: "advanced-functions-tutoring",
    name: "MHF4U Advanced Functions",
    subject: "Advanced Functions",
    serviceType: "MHF4U Advanced Functions tutoring",
    book: "math",
    figure: "LogEquation",
    metaTitle: "MHF4U Tutor | Advanced Functions",
    metaDescription:
      "MHF4U tutoring online for Advanced Functions: polynomials, rational functions, logarithms, radians and trig identities. Call (437) 777-4828.",
    h1: "MHF4U tutoring for Advanced Functions",
    intro:
      "Online lessons for Grade 12 Advanced Functions, one-on-one or in a small group.",
    coursesHeading: "The four MHF4U strands",
    courses: [
      {
        code: "MHF4U",
        name: "Grade 12 Advanced Functions",
        units: [
          {
            name: "Polynomial and rational functions",
            text: "The factor theorem, end behaviour, asymptotes and inequalities."
          },
          {
            name: "Exponential and logarithmic functions",
            text: "The laws of logarithms, and exponential and logarithmic equations."
          },
          {
            name: "Trigonometric functions",
            text: "Radians, the unit circle, compound angles, identities and equations."
          },
          {
            name: "Characteristics of functions",
            text: "Combining and composing functions, and average and instantaneous rates of change."
          }
        ]
      }
    ],
    question: {
      course: "MHF4U",
      topic: "a logarithmic equation",
      question: "Solve `log_{2} *x* + log_{2}(*x* − 2) = 3`.",
      steps: [
        {
          math: "log_{2}[*x*(*x* − 2)] = 3",
          text: "Adding two logs with the same base multiplies what is inside them."
        },
        { math: "*x*(*x* − 2) = 2^{3}", text: "Rewrite in exponential form." },
        { math: "*x*^{2} − 2*x* − 8 = 0", text: "Expand, and bring everything to one side." },
        { math: "(*x* − 4)(*x* + 2) = 0", text: "So `*x* = 4` or `*x* = −2`." },
        {
          math: "*x* = 4",
          text: "Reject `*x* = −2`, because the log of a negative number doesn't exist."
        }
      ],
      answer: "`*x* = 4`",
      watch:
        "Stopping with two answers. Check both in the original equation."
    },
    related: [
      { label: "MCV4U Calculus and Vectors", href: "/subjects/calculus-vectors-tutoring" },
      { label: "Grade 9 to 11 math", href: "/subjects/math-tutoring" },
      { label: "SPH4U Physics", href: "/subjects/sph4u-physics-tutoring" }
    ]
  },
  {
    slug: "calculus-vectors-tutoring",
    name: "MCV4U Calculus and Vectors",
    subject: "Calculus and Vectors",
    serviceType: "MCV4U Calculus and Vectors tutoring",
    book: "math",
    figure: "OpenBox",
    metaTitle: "MCV4U Tutor | Calculus and Vectors",
    metaDescription:
      "MCV4U tutoring online for Grade 12 Calculus and Vectors: limits, derivatives, optimization, vectors, lines and planes. Call (437) 777-4828.",
    h1: "MCV4U tutoring for Calculus and Vectors",
    intro:
      "Online lessons for Grade 12 Calculus and Vectors, one-on-one or in a small group.",
    coursesHeading: "What MCV4U covers",
    courses: [
      {
        code: "MCV4U",
        name: "Grade 12 Calculus and Vectors",
        units: [
          { name: "Rate of change", text: "Limits, tangents, and the derivative from first principles." },
          {
            name: "Derivatives and their applications",
            text: "The power, product and chain rules, curve sketching, optimization, and derivatives of sine, cosine and exponential functions."
          },
          {
            name: "Geometry and algebra of vectors",
            text: "Dot and cross products, and lines and planes in three dimensions."
          }
        ]
      }
    ],
    question: {
      course: "MCV4U",
      topic: "optimization",
      question:
        "A box with a square base and no lid has to hold 4000 cm³. What dimensions use the least cardboard?",
      steps: [
        {
          math: "*x*^{2}*h* = 4000",
          text: "Let the base be `*x*` by `*x*` and the height be `*h*`."
        },
        { math: "*A* = *x*^{2} + 4*xh*", text: "One base and four sides." },
        {
          math: "*A* = *x*^{2} + @f{16 000}{*x*}",
          text: "Replace `*h*` with `4000 ÷ *x*^{2}`."
        },
        { math: "*A*′ = 2*x* − @f{16 000}{*x*^{2}} = 0", text: "The area is lowest where the slope is zero." },
        {
          math: "*x*^{3} = 8000,  *x* = 20",
          text: "Then `*h* = 4000 ÷ 400 = 10`. The second derivative is positive, so this is a minimum."
        }
      ],
      answer: "A 20 cm by 20 cm base, 10 cm high",
      watch:
        "Differentiating before the area is down to one variable."
    },
    related: [
      { label: "MHF4U Advanced Functions", href: "/subjects/advanced-functions-tutoring" },
      { label: "University math", href: "/subjects/university-math-tutoring" },
      { label: "SPH4U Physics", href: "/subjects/sph4u-physics-tutoring" },
      { label: "Grade 9 to 11 math", href: "/subjects/math-tutoring" }
    ]
  },
  {
    slug: "data-management-tutoring",
    name: "MDM4U Data Management",
    subject: "Data Management",
    serviceType: "MDM4U Data Management tutoring",
    book: "statistics",
    figure: "Committee",
    metaTitle: "MDM4U Tutor | Data Management and Statistics",
    metaDescription:
      "MDM4U tutoring online for Data Management: counting, probability, distributions, statistics and the final project. Call (437) 777-4828.",
    h1: "MDM4U tutoring for Data Management",
    intro:
      "Online lessons for MDM4U and first-year statistics, one-on-one or in a small group.",
    coursesHeading: "What MDM4U covers",
    courses: [
      {
        code: "MDM4U",
        name: "Grade 12 Mathematics of Data Management",
        units: [
          { name: "Counting and probability", text: "Permutations, combinations and probability." },
          {
            name: "Probability distributions",
            text: "Binomial, hypergeometric and normal distributions, and expected value."
          },
          { name: "Organization of data for analysis", text: "Sampling, bias and sources of data." },
          { name: "Statistical analysis", text: "Standard deviation, correlation and lines of best fit." },
          {
            name: "Culminating investigation",
            text: "Choosing a question, analysing the data and writing it up."
          }
        ]
      },
      {
        name: "First-year university statistics",
        text: "Hypothesis tests, confidence intervals and regression."
      }
    ],
    question: {
      course: "MDM4U",
      topic: "combinations",
      question:
        "A committee of 4 is chosen at random from 6 students and 5 teachers. What is the probability that it has two of each?",
      steps: [
        {
          math: "_{11}*C*_{4} = 330",
          text: "All the ways to choose 4 people from 11."
        },
        { math: "_{6}*C*_{2} = 15", text: "Ways to choose the two students." },
        { math: "_{5}*C*_{2} = 10", text: "Ways to choose the two teachers." },
        { math: "15 × 10 = 150", text: "Any pair of students can go with any pair of teachers." },
        { math: "*P* = @f{150}{330} = @f{5}{11} ≈ 0.455", text: "The committees we want, over all possible committees." }
      ],
      answer: "5/11, or about 45%",
      watch:
        "Adding 15 and 10. Both choices have to happen, so multiply."
    },
    related: [
      { label: "MHF4U Advanced Functions", href: "/subjects/advanced-functions-tutoring" },
      { label: "Grade 9 to 11 math", href: "/subjects/math-tutoring" },
      { label: "Biology", href: "/subjects/biology-tutoring" }
    ]
  },
  {
    slug: "french-tutoring",
    name: "French",
    subject: "French",
    serviceType: "French tutoring",
    book: "french",
    figure: "Agreement",
    metaTitle: "Online French Tutor in Ontario | Core French",
    metaDescription:
      "Online French tutoring for FSF1D, FSF2D, FSF3U and FSF4U Core French: conversation, grammar, reading and essays. Call (437) 777-4828.",
    h1: "Core French tutoring for Grade 9 to 12",
    intro:
      "Online lessons in Core French, FSF1D to FSF4U, one-on-one or in a small group.",
    coursesHeading: "French courses we tutor",
    courses: [
      {
        code: "FSF1D",
        name: "Grade 9 Core French",
        text: "Everyday conversation, the present tense and the passé composé."
      },
      {
        code: "FSF2D",
        name: "Grade 10 Core French",
        text: "Past and future tenses, pronouns and longer writing."
      },
      {
        code: "FSF3U",
        name: "Grade 11 Core French",
        text: "Longer readings, written opinions, and the conditional and subjunctive."
      },
      {
        code: "FSF4U",
        name: "Grade 12 Core French",
        text: "Essays, literature and discussion in French."
      }
    ],
    question: {
      course: "Core French",
      topic: "past participle agreement",
      question: "Complete the sentence with the past participle of écrire: « La lettre que j’ai ___ est sur la table. »",
      steps: [
        { text: "Écrire takes avoir in the passé composé, and its past participle is écrit." },
        {
          text: "With avoir, the participle agrees with the direct object only when the object comes before the verb."
        },
        { text: "Here que stands for la lettre, and it comes before j’ai écrit." },
        { text: "La lettre is feminine and singular, so add an e." }
      ],
      answer: "La lettre que j’ai écrite est sur la table.",
      watch:
        "Making it agree with the person speaking. That's the rule for être."
    },
    related: []
  },
  {
    slug: "computer-science-tutoring",
    name: "Computer science",
    subject: "Computer science",
    serviceType: "Computer science tutoring",
    book: "cs",
    figure: "Trace",
    metaTitle: "Computer Science Tutor | ICS3U and ICS4U",
    metaDescription:
      "Online computer science tutoring for ICS3U, ICS4U and first-year programming in Python, Java and C. Call (437) 777-4828.",
    h1: "Computer science tutoring for ICS3U, ICS4U and first year",
    intro:
      "Online lessons in ICS3U, ICS4U and first-year programming, one-on-one or in a small group.",
    coursesHeading: "Programming courses we tutor",
    courses: [
      {
        code: "ICS3U",
        name: "Grade 11 Computer Science",
        text: "Variables, conditions, loops, lists and functions."
      },
      {
        code: "ICS4U",
        name: "Grade 12 Computer Science",
        text: "Classes and objects, recursion, sorting, searching, files and a larger project."
      },
      {
        name: "First-year university programming",
        text: "Python, Java or C, and data structures."
      }
    ],
    question: {
      course: "ICS3U",
      topic: "finding a bug",
      question:
        "This function should count the numbers over a limit. Given [9, 4, 7, 8] and a limit of 5, it prints 2. What is wrong with it?",
      steps: [
        { text: "9, 7 and 8 are over 5, so it should print 3." },
        { text: "range(1, 4) gives 1, 2 and 3." },
        { text: "Python counts from 0, so nums[0], the 9, is never checked." },
        {
          text: "Start the loop at 0."
        }
      ],
      answer: "Change range(1, len(nums)) to range(len(nums))",
      watch:
        "Starting a loop at 1. The first item in a Python list is at 0."
    },
    related: [
      { label: "MHF4U Advanced Functions", href: "/subjects/advanced-functions-tutoring" },
      { label: "MCV4U Calculus and Vectors", href: "/subjects/calculus-vectors-tutoring" },
      { label: "Math", href: "/subjects/math-tutoring" }
    ]
  }
];

export function getSubject(slug: string): SubjectContent | undefined {
  return subjects.find((s) => s.slug === slug);
}

export const subjectSlugs = subjects.map((s) => s.slug);

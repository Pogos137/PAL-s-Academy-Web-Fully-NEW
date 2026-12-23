import type { SubjectFigure } from "@/components/figures/subjects";
import type { QA } from "@/components/sections/FaqList";
import type { SubjectKey } from "@/lib/courses";
import type { WorkedQuestion } from "@/lib/worked-questions";

// Everything on /subjects/<slug>. One entry per page.
//
// Ground rules: no prices, no grade guarantees, no claims about how many students or
// tutors we have. Nothing about university admissions, prerequisites or which course
// to choose: people should get that from their school or the official source. FAQs are
// about how we tutor the course. Unit names follow the Ontario curriculum documents.
// Text can use [links](/path) and `equations` (see components/ui/InlineLinks.tsx).
//
// Each search term belongs to one page: general terms ("chemistry tutor") to the
// subject page, course codes ("SCH4U") to the course page, and anything with a city
// in it to /tutoring. Don't put a city in a title here.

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
  figure: SubjectFigure;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  coursesHeading: string;
  courses: CourseOutline[];
  question: WorkedQuestion;
  notesHeading: string;
  notes: { title: string; body: string }[];
  faqs: QA[];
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
    metaTitle: "Chemistry Tutor, Grade 11 to University",
    metaDescription:
      "Online chemistry tutoring for SCH3U, SCH4U and first-year university. One-on-one or in a small group, 60 minutes a week. Call (437) 777-4828.",
    h1: "Chemistry tutoring for Grade 11 to first-year university",
    intro:
      "Grade 11 chemistry introduces the mole, and almost everything after it depends on that. When a student is stuck in SCH4U the gap is often back in SCH3U, so that is where we look first.",
    coursesHeading: "Chemistry courses we tutor",
    courses: [
      {
        code: "SCH3U",
        name: "Grade 11 Chemistry",
        units: [
          {
            name: "Matter, chemical trends and bonding",
            text: "Reading the periodic table for trends, naming compounds and drawing Lewis structures."
          },
          {
            name: "Chemical reactions",
            text: "Predicting products and balancing. Students who don't know their polyatomic ions lose time on every question here."
          },
          {
            name: "Quantities in chemical reactions",
            text: "Moles, limiting reagents and percent yield. SCH4U leans on this unit more than any other."
          },
          {
            name: "Solutions and solubility",
            text: "Concentration, dilution, precipitates, acids and bases, and a first titration."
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
        text: "General chemistry and introductory organic, taught from your own course outline."
      },
      {
        code: "SNC1W",
        name: "Grade 9 and 10 Science",
        text: "SNC1W and SNC2D cover biology, chemistry, physics and earth science in one course. We tutor all of it."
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
          text: "Balance the equation first. The coefficients are where the 2 to 1 ratio comes from."
        },
        {
          math: "*n*(H_{2}) = @f{4.00 g}{2.02 g/mol} = 1.98 mol",
          text: "Molecules react by number, so turn both masses into moles before comparing them."
        },
        {
          math: "*n*(O_{2}) = @f{16.0 g}{32.00 g/mol} = 0.500 mol",
          text: "Oxygen gas is O₂, so its molar mass is 32.00 g/mol. Using 16.00 is a common slip."
        },
        {
          math: "0.500 × 2 = 1.00 mol H_{2}",
          text: "That much oxygen can only use 1.00 mol of hydrogen, and there is 1.98 mol. The oxygen runs out first."
        },
        {
          math: "*m*(H_{2}O) = 1.00 × 18.02 = 18.0 g",
          text: "Each mole of oxygen makes two moles of water. The other 0.98 mol of hydrogen, about 2.0 g, has nothing to react with."
        }
      ],
      answer: "18.0 g of water, with about 2.0 g of hydrogen left",
      watch:
        "Choosing the reactant with the smaller mass as the one that runs out. Here the hydrogen weighs less, and it is the one left over."
    },
    notesHeading: "What we work on most",
    notes: [
      {
        title: "The mole",
        body: "A mole is a count, the way a dozen is. A student who has only learned it as a calculator step can finish the first worksheet and then stall on limiting reagents. We go back to what the number is counting."
      },
      {
        title: "Names and charges",
        body: "Sulfate, sulfite and sulfide are three different things, and one letter changes the whole question. Lessons start with a few minutes of recall until the student stops needing it."
      },
      {
        title: "Significant digits and units",
        body: "They're worth a mark on most calculations. Teachers differ on how strict they are, so we use your teacher's rule."
      }
    ],
    faqs: [
      {
        q: "Can the tutor go over a test my student just got back?",
        a: "Yes. It’s one of the best things to bring. The tutor goes through each lost mark and works out whether it was a missing idea, a slip in the calculation or an answer that stopped too soon."
      },
      {
        q: "Can we start partway through the semester?",
        a: "Yes. We look at the last test and at the unit being taught now, then plan around the next test date."
      },
      {
        q: "Do you help with lab reports?",
        a: "Yes. We go through what the lab was testing, how to lay out the calculations and what belongs in the analysis. The student writes the report."
      }
    ],
    related: [
      { label: "SCH4U Chemistry", href: "/subjects/sch4u-chemistry-tutoring" },
      { label: "University chemistry", href: "/subjects/university-chemistry-tutoring" },
      { label: "Biology", href: "/subjects/biology-tutoring" },
      { label: "Physics", href: "/subjects/physics-tutoring" }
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
      "Organic is mostly patterns, equilibrium is mostly algebra, and the exam asks for both. We start with the unit your class is on now and keep the earlier ones in practice.",
    coursesHeading: "The five SCH4U units",
    courses: [
      {
        code: "SCH4U",
        name: "Grade 12 Chemistry, University Preparation",
        units: [
          {
            name: "Organic chemistry",
            text: "Naming, functional groups and the reactions that turn one into another. We have students redraw a reaction map from memory until it's complete."
          },
          {
            name: "Structure and properties of matter",
            text: "Quantum numbers, electron configurations, molecular shapes and the forces between molecules."
          },
          {
            name: "Energy changes and rates of reaction",
            text: "Calorimetry, Hess's law, enthalpies of formation, and rate laws worked out from lab data."
          },
          {
            name: "Chemical systems and equilibrium",
            text: "ICE tables, Le Châtelier's principle, `*K*_{a}` and `*K*_{b}`, buffers, titration curves and `*K*_{sp}`. It has the most algebra of the five."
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
          text: "A weak acid only partly splits up. Treat it as an equilibrium question first and a pH question second."
        },
        {
          math: "*K*_{a} = @f{*x*^{2}}{0.10 − *x*} = 1.8 × 10^{−5}",
          text: "From the ICE table, `*x*` is the concentration of both ions."
        },
        {
          math: "*x*^{2} ≈ (0.10)(1.8 × 10^{−5})",
          text: "`*x*` is tiny beside 0.10, so leave it out of the bottom. The usual test is that `0.10 ÷ *K*_{a}` is over 500. Here it's more than 5000."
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
        "Taking the log of 0.10 right away. That gives a pH of 1.00, which is the answer for a strong acid."
    },
    notesHeading: "How we prepare for SCH4U tests",
    notes: [
      {
        title: "Marking the working",
        body: "Long SCH4U questions carry one early mistake through every line after it. We mark practice with the working in view, so the student can see which line went wrong and what the rest was still worth."
      },
      {
        title: "Going back to Grade 11",
        body: "Equilibrium assumes a student can balance equations and convert moles without stopping to think. If that's slow, a couple of lessons on [SCH3U chemistry](/subjects/chemistry-tutoring) will do more than another equilibrium worksheet."
      }
    ],
    faqs: [
      {
        q: "Do you help with SCH4U homework?",
        a: "Yes. Bring the questions you’re stuck on. The tutor works through one with you and has you do the next, so the method sticks."
      },
      {
        q: "What should I bring to the first lesson?",
        a: "Your course outline, your notes for the current unit and your last test. The tutor plans the next few weeks from those."
      },
      {
        q: "Can I get help with just one unit?",
        a: "Yes. Tell us the unit and the test date when you call."
      }
    ],
    related: [
      { label: "Grade 11 and university chemistry", href: "/subjects/chemistry-tutoring" },
      { label: "SPH4U Physics", href: "/subjects/sph4u-physics-tutoring" },
      { label: "SBI4U Biology", href: "/subjects/sbi4u-biology-tutoring" }
    ]
  },
  {
    slug: "university-chemistry-tutoring",
    name: "University chemistry",
    subject: "University chemistry",
    serviceType: "First-year university chemistry tutoring",
    book: "chemistry",
    figure: "HalfLife",
    metaTitle: "University Chemistry Tutor | First Year",
    metaDescription:
      "First-year university chemistry tutoring online: general chemistry, introductory organic, and chemistry and math prep before first year. (437) 777-4828.",
    h1: "First-year university chemistry tutoring",
    intro:
      "First-year chemistry gets through a topic in days, with labs and problem sets due at the same time. A weekly lesson is a set time to catch what the lectures went past.",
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
        name: "The math inside it",
        text: "Logarithms, rearranging, units and significant figures, for students whose chemistry is fine until the calculation starts."
      },
      {
        name: "Your own course",
        text: "Every university puts first-year chemistry in a different order. Send us the outline and we follow it."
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
          text: "In a first-order reaction the half-life stays the same however much you start with."
        },
        {
          math: "60 min = 2 half-lives",
          text: "Check whether the time is a whole number of half-lives before reaching for the calculator."
        },
        { math: "@f{1}{2} × @f{1}{2} = @f{1}{4}", text: "Half is left after 30 minutes, and half of that after 60." },
        {
          math: "@f{[A]}{[A]_{0}} = *e*^{−(0.0231)(60)} = 0.25",
          text: "The integrated rate law agrees, and it also works when the time falls between half-lives."
        }
      ],
      answer: "One quarter, or 25%",
      watch:
        "Using the half-life shortcut on a zero-order or second-order reaction. In those, the half-life changes as the reaction goes on."
    },
    notesHeading: "Before and during first year",
    notes: [
      {
        title: "Chemistry and math prep before first year",
        body: "If you have a few weeks before classes start, we can run a short prep course in the chemistry and math that first-year courses assume: moles, equilibrium and organic naming, then derivatives, logarithms and rearranging. It's one-on-one, so it skips what you already know."
      },
      {
        title: "Midterms",
        body: "We practise with past papers when the course releases them, under the real time limit, and go over the ones you didn't finish as carefully as the ones you got wrong."
      },
      {
        title: "Second attempts",
        body: "If you're retaking the course, bring the old midterm. It's the quickest way to see what to work on."
      }
    ],
    faqs: [
      {
        q: "Do you tutor first-year organic chemistry?",
        a: "Yes. We go through each mechanism until you can draw the arrows without looking, and we use the reactions your course has covered so far."
      },
      {
        q: "Will you help me with my problem set?",
        a: "Yes. We work through similar problems until you can do the set on your own. We don’t complete graded work for students."
      },
      {
        q: "Can we meet more often before a midterm?",
        a: "Yes. Tell us the date a couple of weeks ahead and we’ll look for extra times with your tutor."
      }
    ],
    related: [
      { label: "SCH4U Chemistry", href: "/subjects/sch4u-chemistry-tutoring" },
      { label: "MCV4U Calculus and Vectors", href: "/subjects/calculus-vectors-tutoring" },
      { label: "Biology", href: "/subjects/biology-tutoring" }
    ]
  },
  {
    slug: "physics-tutoring",
    name: "Physics",
    subject: "Physics",
    serviceType: "Physics tutoring",
    book: "physics",
    figure: "Braking",
    metaTitle: "Physics Tutor, Grade 11 to University",
    metaDescription:
      "Online physics tutoring and small-group physics classes for SPH3U, SPH4U and first-year university. 60 minutes a week. Call (437) 777-4828.",
    h1: "Physics tutoring for Grade 11 to first-year university",
    intro:
      "Most physics questions are lost before the math starts, when the words have to be turned into a diagram. We spend more time on that step than on anything else.",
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
        text: "Mechanics, waves, electricity and magnetism, with or without calculus depending on the course you're in."
      }
    ],
    question: {
      course: "SPH3U",
      topic: "motion with constant acceleration",
      question: "A cyclist moving at 8.0 m/s brakes to a stop in 5.0 m. What is the acceleration?",
      steps: [
        {
          math: "*v*_{1} = 8.0 m/s,  *v*_{2} = 0,  Δ*d* = 5.0 m",
          text: "List what you know. “To a stop” means the final velocity is zero, even though the question never gives that number."
        },
        {
          math: "*v*_{2}^{2} = *v*_{1}^{2} + 2*a*Δ*d*",
          text: "Time isn't in the list, so pick the equation that doesn't use it."
        },
        { math: "0 = (8.0)^{2} + 2*a*(5.0)", text: "Put the numbers in before rearranging. It's easier to check." },
        {
          math: "*a* = @f{−64}{10} = −6.4 m/s^{2}",
          text: "The negative sign means the acceleration points backward, which is what braking does."
        }
      ],
      answer: "6.4 m/s² [backward]",
      watch:
        "Dropping the negative sign, or leaving out the direction. The number is right and the answer still loses a mark."
    },
    notesHeading: "What we work on most",
    notes: [
      {
        title: "Diagrams first",
        body: "A free-body diagram with one force missing leads to a wrong answer that looks right. The student draws it before choosing an equation, on easy questions too."
      },
      {
        title: "The algebra underneath",
        body: "If rearranging an equation takes five minutes, there's no time left for the physics. When that's the real problem we stop and work on it."
      },
      {
        title: "A class or a private tutor",
        body: "Some students want a physics class with other people in it. PAL's Circle is three or four students in the same course with one tutor. One-on-one is better if the student is more than a unit behind."
      }
    ],
    faqs: [
      {
        q: "My math is weak. Can you still help with physics?",
        a: "Yes. Grade 11 physics uses three things from math: rearranging an equation, basic trigonometry and reading the slope of a graph. If one of them is missing, we teach it as it comes up."
      },
      {
        q: "Do you help with physics homework?",
        a: "Yes. We start with the diagram for the first question, let the student take the next one, and step in where the work goes off track."
      },
      {
        q: "Can we book a lesson before a test?",
        a: "Yes. Send us the topics on the test when you book it, and the tutor builds the lesson from them."
      }
    ],
    related: [
      { label: "SPH4U Physics", href: "/subjects/sph4u-physics-tutoring" },
      { label: "Math", href: "/subjects/math-tutoring" },
      { label: "Physics tutoring in Toronto", href: "/tutoring/toronto/physics" },
      { label: "Physics tutoring in Mississauga", href: "/tutoring/mississauga/physics" }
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
      "SPH4U takes the forces and energy from Grade 11 and moves them into two dimensions. One question can need a diagram, a set of components and three equations, so we teach students to lay the work out where they can follow it back.",
    coursesHeading: "The five SPH4U units",
    courses: [
      {
        code: "SPH4U",
        name: "Grade 12 Physics, University Preparation",
        units: [
          { name: "Dynamics", text: "Inclines, connected objects, and motion in a circle." },
          {
            name: "Energy and momentum",
            text: "Springs, collisions in two dimensions, and deciding which quantity is conserved."
          },
          {
            name: "Gravitational, electric and magnetic fields",
            text: "Orbits, Coulomb's law, charges moving between plates, and the right-hand rule."
          },
          { name: "The wave nature of light", text: "Double slits, thin films and diffraction gratings." },
          {
            name: "Quantum mechanics and special relativity",
            text: "Time dilation, the photoelectric effect and matter waves. There's less algebra here and more explaining."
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
          text: "At the top speed, static friction is at its maximum. It points to the centre of the curve."
        },
        {
          math: "*μ*_{s}*mg* = @f{*mv*^{2}}{*r*}",
          text: "Friction is the only force toward the centre, so set it equal to the centripetal force. The mass cancels."
        },
        {
          math: "*v* = @r{*μ*_{s}*gr*} = @r{(0.80)(9.8)(45)}",
          text: "Solve for the speed before putting numbers in. There's less to copy wrong."
        },
        {
          math: "*v* = 19 m/s",
          text: "That is 68 km/h, a believable limit for a tight ramp. Always check that the size makes sense."
        }
      ],
      answer: "19 m/s, or about 68 km/h",
      watch:
        "Drawing a separate centripetal force on the diagram. Friction is already doing that job, so the extra arrow counts it twice."
    },
    notesHeading: "How we prepare for SPH4U tests",
    notes: [
      {
        title: "Mixed practice",
        body: "Test questions don't say which unit they come from. We mix them early, so the student gets used to choosing between forces, energy and momentum before calculating anything."
      },
      {
        title: "Components",
        body: "Two-dimensional momentum depends on breaking vectors into components, which is a Grade 11 skill. We check it in the first lesson."
      }
    ],
    faqs: [
      {
        q: "How often should we meet?",
        a: "Once a week suits most students. Two lessons a week makes sense when a unit has gone badly or an exam is close."
      },
      {
        q: "Do you help with SPH4U labs and assignments?",
        a: "Yes. We help with planning the lab, reading the graphs and checking the uncertainty. The student writes it up."
      },
      {
        q: "What does a student need for a physics lesson?",
        a: "The question set or test they’re working on, a calculator, and paper or a tablet to draw on."
      }
    ],
    related: [
      { label: "Grade 11 and university physics", href: "/subjects/physics-tutoring" },
      { label: "MCV4U Calculus and Vectors", href: "/subjects/calculus-vectors-tutoring" },
      { label: "SCH4U Chemistry", href: "/subjects/sch4u-chemistry-tutoring" }
    ]
  },
  {
    slug: "biology-tutoring",
    name: "Biology",
    subject: "Biology",
    serviceType: "Biology tutoring",
    book: "biology",
    figure: "Punnett",
    metaTitle: "Biology Tutor, Grade 11 to University",
    metaDescription:
      "Online biology tutoring for SBI3U, SBI4U and first-year university. Genetics, physiology, metabolism and written answers. Call (437) 777-4828.",
    h1: "Biology tutoring for Grade 11 to first-year university",
    intro:
      "Biology tests ask students to explain, and knowing the terms is only part of that. An answer that names the right process without saying how one step leads to the next gets half marks, so we practise writing answers out in full.",
    coursesHeading: "Biology courses we tutor",
    courses: [
      {
        code: "SBI3U",
        name: "Grade 11 Biology",
        units: [
          {
            name: "Diversity of living things",
            text: "Classification keys, and what separates viruses, bacteria and protists."
          },
          { name: "Evolution", text: "Natural selection, the evidence for common ancestry, and how new species form." },
          {
            name: "Genetic processes",
            text: "Meiosis, Punnett squares, pedigrees and sex-linked traits. This unit has the most problem solving."
          },
          {
            name: "Animals: structure and function",
            text: "Digestion, breathing and circulation, and what happens when one of them fails."
          },
          {
            name: "Plants: anatomy, growth and function",
            text: "Plant tissues, transport, and how plants respond to light and gravity."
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
        text: "Cell biology, genetics, physiology and introductory biochemistry for life science and nursing students."
      }
    ],
    question: {
      course: "SBI3U",
      topic: "carriers and probability",
      question:
        "Cystic fibrosis is a recessive condition. Two parents are both carriers. What is the chance their child has it? If the child doesn't have it, what is the chance they are a carrier?",
      steps: [
        { math: "Ff × Ff", text: "A carrier has one copy of each allele and doesn't have the condition." },
        { math: "FF,  Ff,  Ff,  ff", text: "The Punnett square gives four results, each equally likely." },
        { math: "@f{1}{4}", text: "Only ff has cystic fibrosis. That's one box out of four." },
        {
          math: "@f{2}{3}",
          text: "For the second part, we've been told the child isn't ff, so cross that box out. Two of the three that remain are Ff."
        }
      ],
      answer: "1 in 4, then 2 in 3",
      watch:
        "Answering one half for the second part. Once ff is ruled out there are three boxes left to count, and it’s easy to go on dividing by four."
    },
    notesHeading: "What we work on most",
    notes: [
      {
        title: "Learning the terms",
        body: "SBI3U has hundreds of them. We have students quiz themselves a little each week, because recalling a term holds up better on a test than rereading it."
      },
      {
        title: "Diagrams",
        body: "Label the heart, follow the pedigree, read the graph. We practise from blank diagrams so nothing is left to recognition."
      },
      {
        title: "Written answers",
        body: "A question worth four marks usually wants four linked points. We show the student how to find them and put them in order."
      }
    ],
    faqs: [
      {
        q: "My student studies for hours and still gets 60s. What would you change?",
        a: "Usually the method. Before adding hours, we look at how they study: whether they test themselves, work from blank diagrams and write full answers, or mostly reread the notes."
      },
      {
        q: "Do you help with biology assignments and presentations?",
        a: "Yes. We help the student plan it, check the science and practise explaining it. The writing stays theirs."
      },
      {
        q: "Can a student come for one unit, such as genetics?",
        a: "Yes. Tell us which unit it is and when the test is, and we’ll plan lessons up to that date."
      }
    ],
    related: [
      { label: "SBI4U Biology", href: "/subjects/sbi4u-biology-tutoring" },
      { label: "Chemistry", href: "/subjects/chemistry-tutoring" },
      { label: "MDM4U Data Management", href: "/subjects/data-management-tutoring" }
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
      "Biochemistry, metabolism and molecular genetics arrive one after another in SBI4U, and each one expects you to have kept the last. We review old units while new ones are being taught, so there is less to relearn before the exam.",
    coursesHeading: "The five SBI4U units",
    courses: [
      {
        code: "SBI4U",
        name: "Grade 12 Biology, University Preparation",
        units: [
          { name: "Biochemistry", text: "Macromolecules, functional groups, enzymes and how things cross a membrane." },
          {
            name: "Metabolic processes",
            text: "Cellular respiration and photosynthesis. Learn where each stage happens and what goes in and out before memorizing the molecules in between."
          },
          {
            name: "Molecular genetics",
            text: "Replication, transcription, translation, mutations and gene control. The enzyme names blur together, so we have students draw each process from memory."
          },
          {
            name: "Homeostasis",
            text: "The nervous, endocrine and excretory systems, and the feedback loops that connect them."
          },
          {
            name: "Population dynamics",
            text: "Growth models, carrying capacity and how species affect each other. It's short, and classes often reach it with little time left."
          }
        ]
      }
    ],
    question: {
      course: "SBI4U",
      topic: "the electron transport chain",
      question: "Cyanide binds to complex IV of the electron transport chain. Explain why the mitochondrion stops making ATP.",
      steps: [
        { text: "Complex IV passes electrons to oxygen, the final acceptor. With cyanide bound to it, it can't." },
        { text: "The carriers before it are still holding their electrons, so the chain backs up all the way to NADH." },
        {
          text: "Electrons have stopped moving, so the complexes stop pumping H⁺ into the intermembrane space."
        },
        { text: "The H⁺ gradient runs down, and ATP synthase has nothing left to drive it." },
        {
          text: "NADH can't be turned back into NAD⁺ either, so pyruvate oxidation and the Krebs cycle stop as well. The cell is left with glycolysis and fermentation."
        }
      ],
      answer: "No electron flow, so no H⁺ gradient, so no ATP from ATP synthase",
      watch:
        "Writing “cyanide stops ATP synthase”. That skips the chain and the gradient, and those are the steps the marks are for."
    },
    notesHeading: "How we prepare for SBI4U tests",
    notes: [
      {
        title: "Drawing from a blank page",
        body: "Draw the pathway, compare it with the notes, and fix what was missing. Then do it again a week later. It's slower than highlighting and it shows exactly what hasn't been learned."
      },
      {
        title: "Connecting the units",
        body: "Enzymes from the first unit come back in respiration and again in DNA replication. Exam questions tend to sit where two units meet, so we point those places out as they come up."
      }
    ],
    faqs: [
      {
        q: "There’s so much to memorize. How do you help with that?",
        a: "We break it into small sets and quiz the student on them every week. Then we move on to using the terms in full answers, because that’s what the tests ask for."
      },
      {
        q: "When is a good time to start?",
        a: "Any point in the semester. Starting early means older units stay fresh. Starting late means we begin with whatever is on the next test."
      },
      {
        q: "Do you help with SBI4U labs?",
        a: "Yes. We can go over the design of the experiment, the data and how to organize the write-up."
      }
    ],
    related: [
      { label: "Grade 11 and university biology", href: "/subjects/biology-tutoring" },
      { label: "SCH4U Chemistry", href: "/subjects/sch4u-chemistry-tutoring" },
      { label: "MDM4U Data Management", href: "/subjects/data-management-tutoring" }
    ]
  },
  {
    slug: "math-tutoring",
    name: "Math",
    subject: "Math",
    serviceType: "Math tutoring",
    book: "math",
    figure: "Ball",
    metaTitle: "Math Tutor, Grade 9 to University",
    metaDescription:
      "Online math tutoring for MTH1W, MPM2D, MCR3U, Grade 12 math and first-year university. One-on-one or in a small group. Call (437) 777-4828.",
    h1: "Math tutoring for Grade 9 to first-year university",
    intro:
      "Every math course assumes the one before it. When Grade 11 functions stop making sense, the cause is often factoring or fractions from two years earlier. We find the earliest gap and work forward from there.",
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
          { name: "Trigonometry", text: "Similar triangles, then the sine and cosine laws." }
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
        text: "Derivatives and their uses, then lines and planes in three dimensions."
      },
      {
        code: "MDM4U",
        name: "Grade 12 Data Management",
        href: "/subjects/data-management-tutoring",
        text: "Counting, probability, distributions and a data project."
      },
      { name: "First-year university math", text: "Calculus, linear algebra and statistics." }
    ],
    question: {
      course: "MPM2D",
      topic: "completing the square",
      question:
        "A ball is thrown so that its height in metres after `*t*` seconds is `*h* = −5*t*^{2} + 20*t* + 1.5`. What is its greatest height, and when does it get there?",
      steps: [
        {
          math: "*h* = −5(*t*^{2} − 4*t*) + 1.5",
          text: "Take −5 out of the first two terms. The +20 becomes −4 inside the brackets."
        },
        {
          math: "*h* = −5(*t*^{2} − 4*t* + 4 − 4) + 1.5",
          text: "Half of 4 is 2, and 2 squared is 4. Add it and take it away, so nothing has changed."
        },
        {
          math: "*h* = −5(*t* − 2)^{2} + 20 + 1.5",
          text: "The −4 is multiplied by −5 on its way out of the brackets, which makes +20."
        },
        {
          math: "*h* = −5(*t* − 2)^{2} + 21.5",
          text: "The squared part is zero when `*t* = 2`. Anywhere else it takes something away from 21.5."
        }
      ],
      answer: "21.5 m, after 2 seconds",
      watch:
        "Moving the −4 out without multiplying it by −5. That gives a greatest height of −2.5 m, which would put the ball underground."
    },
    notesHeading: "How lessons work",
    notes: [
      {
        title: "Finding the gap",
        body: "In the first lesson the student works through a few questions from earlier grades while the tutor watches how they do them. The working shows more than the mark does."
      },
      {
        title: "Practice between lessons",
        body: "A short set of questions chosen for that week, gone over at the start of the next lesson."
      },
      {
        title: "Word problems",
        body: "We slow down on the first line. What is unknown, and what is the question asking for? Once that's written down, the algebra is usually familiar."
      }
    ],
    faqs: [
      {
        q: "Do you help with math homework?",
        a: "Yes. Students can bring homework to every lesson. It shows the tutor exactly where they get stuck, and that step is what they practise."
      },
      {
        q: "Do you follow our teacher’s order of units?",
        a: "Yes. Schools teach the units in different orders, so send us the course outline or a photo of the last test."
      },
      {
        q: "My student is a year behind. Is it too late?",
        a: "No, but it takes longer. We split the lesson between this week’s unit and the older material it depends on, and we tell you honestly how far along things are."
      }
    ],
    related: [
      { label: "MHF4U Advanced Functions", href: "/subjects/advanced-functions-tutoring" },
      { label: "MCV4U Calculus and Vectors", href: "/subjects/calculus-vectors-tutoring" },
      { label: "MDM4U Data Management", href: "/subjects/data-management-tutoring" },
      { label: "Computer science", href: "/subjects/computer-science-tutoring" }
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
      "MHF4U covers four families of functions in one semester and tests them together at the end. Calculus assumes all of it, so a gap left here turns up again in MCV4U.",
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
            text: "The laws of logarithms, solving equations, and knowing which solutions to reject."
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
        { math: "*x*(*x* − 2) = 2^{3}", text: "Rewrite the equation in exponential form." },
        { math: "*x*^{2} − 2*x* − 8 = 0", text: "Expand, and bring everything to one side." },
        { math: "(*x* − 4)(*x* + 2) = 0", text: "So `*x* = 4` or `*x* = −2`." },
        {
          math: "*x* = 4",
          text: "Try both in the original equation. `*x* = −2` asks for the log of a negative number, which doesn't exist."
        }
      ],
      answer: "`*x* = 4`",
      watch:
        "Stopping with two answers. Combining the logs is what lets the second one in, so this check is part of the solution."
    },
    notesHeading: "Where MHF4U gets hard",
    notes: [
      {
        title: "Trig identities",
        body: "There's no fixed method for proving an identity, which makes some students nervous. We build a short list of first moves, such as writing everything in sine and cosine, and practise choosing between them."
      },
      {
        title: "Radians",
        body: "Students who keep converting back to degrees run out of time on the test. We work in radians from the first trig lesson."
      }
    ],
    faqs: [
      {
        q: "What if my student has forgotten Grade 11 functions?",
        a: "We go back to the parts MHF4U uses, mainly factoring, transformations and exponent rules, and teach them alongside the current unit."
      },
      {
        q: "The exam is in two weeks. Is it worth starting now?",
        a: "Yes, with realistic expectations. We work from the old unit tests, pick the topics that cost the most marks and leave the rest."
      },
      {
        q: "Can my student take MHF4U lessons in a group?",
        a: "Yes. PAL’s Circle groups have three or four students in the same course. Tell us it’s MHF4U and we’ll let you know whether a group is starting."
      }
    ],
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
      "MCV4U tutoring online for Calculus and Vectors: limits, derivatives, optimization, lines and planes, plus first-year calculus. Call (437) 777-4828.",
    h1: "MCV4U tutoring for Calculus and Vectors",
    intro:
      "MCV4U is two courses in one. The first is derivatives and what they are good for. The second is lines and planes in three dimensions. A student can do well in one and struggle in the other, so tell us which half you're in.",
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
            text: "Dot and cross products, equations of lines and planes, and how planes meet."
          }
        ]
      },
      {
        name: "First-year university calculus",
        text: "Limits, derivatives, integrals and series."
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
          text: "Let the base be `*x*` by `*x*` and the height be `*h*`. The volume is fixed, so this ties the two together."
        },
        { math: "*A* = *x*^{2} + 4*xh*", text: "One base and four sides. There is no lid." },
        {
          math: "*A* = *x*^{2} + @f{16 000}{*x*}",
          text: "Replace `*h*` with `4000 ÷ *x*^{2}`, so there's only one variable left."
        },
        { math: "*A*′ = 2*x* − @f{16 000}{*x*^{2}} = 0", text: "The area is lowest where the slope is zero." },
        {
          math: "*x*^{3} = 8000,  *x* = 20",
          text: "Then `*h* = 4000 ÷ 400 = 10`. The second derivative is positive, so this is a minimum."
        }
      ],
      answer: "A 20 cm by 20 cm base, 10 cm high",
      watch:
        "Differentiating while there are still two letters in the area. Use the volume to get rid of one of them first."
    },
    notesHeading: "Where MCV4U gets hard",
    notes: [
      {
        title: "The algebra after the calculus",
        body: "Product and chain rule questions go wrong in the simplifying more often than in the derivative. We practise taking out common factors until it's quick."
      },
      {
        title: "Picturing planes",
        body: "Three planes can meet at a point, meet along a line, or never all meet at once. We sketch the cases before solving anything, so the algebra has a picture to match."
      }
    ],
    faqs: [
      {
        q: "Can you help with only the vectors half?",
        a: "Yes. Tell us which half your class is on and when the next test is."
      },
      {
        q: "Do you tutor first-year calculus as well?",
        a: "Yes. That includes integration and series, which come after MCV4U. We work from your own course outline and problem sets."
      },
      {
        q: "I haven’t taken math since last year. What should I review first?",
        a: "Factoring, exponent rules, function notation and the unit circle. We can check all four in one lesson."
      }
    ],
    related: [
      { label: "MHF4U Advanced Functions", href: "/subjects/advanced-functions-tutoring" },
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
    metaTitle: "MDM4U Tutor | Data Management",
    metaDescription:
      "MDM4U tutoring online for Data Management: counting, probability, distributions, statistics and the final project. Call (437) 777-4828.",
    h1: "MDM4U tutoring for Data Management",
    intro:
      "MDM4U is a math course with a lot of reading in it. The hard part of a counting question is working out what is being counted, so we practise that before the formulas.",
    coursesHeading: "What MDM4U covers",
    courses: [
      {
        code: "MDM4U",
        name: "Grade 12 Mathematics of Data Management",
        units: [
          { name: "Counting and probability", text: "Permutations, combinations, and when order matters." },
          {
            name: "Probability distributions",
            text: "Binomial, hypergeometric and normal distributions, and expected value."
          },
          { name: "Organization of data for analysis", text: "Sampling, bias, and judging where data came from." },
          { name: "Statistical analysis", text: "Standard deviation, correlation and lines of best fit." },
          {
            name: "Culminating investigation",
            text: "Choosing a question that has data behind it, analysing it and writing it up."
          }
        ]
      },
      {
        name: "First-year university statistics",
        text: "Hypothesis tests, confidence intervals and regression, for psychology, life science, nursing and business students."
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
          text: "All the ways to choose 4 people from 11. A committee has no order, so use combinations."
        },
        { math: "_{6}*C*_{2} = 15", text: "Ways to choose the two students." },
        { math: "_{5}*C*_{2} = 10", text: "Ways to choose the two teachers." },
        { math: "15 × 10 = 150", text: "Multiply, because any pair of students can go with any pair of teachers." },
        { math: "*P* = @f{150}{330} = @f{5}{11} ≈ 0.455", text: "The committees we want, over all the committees there are." }
      ],
      answer: "5/11, or about 45%",
      watch:
        "Adding 15 and 10. When both things have to happen, multiply. Add only when it's one or the other."
    },
    notesHeading: "Where MDM4U marks go",
    notes: [
      {
        title: "Small words",
        body: "“At least”, “exactly” and “at most” each need different arithmetic. We have students underline them and sort the questions before solving any."
      },
      {
        title: "The final project",
        body: "Students lose marks by picking a topic with no usable data. We test the question in the first week, while there's still time to change it."
      }
    ],
    faqs: [
      {
        q: "Can you help with the final project?",
        a: "Yes. We help the student choose a question that has usable data, plan the analysis and check the write-up. The project stays their own work."
      },
      {
        q: "Do you tutor first-year statistics?",
        a: "Yes. We cover probability, hypothesis tests, confidence intervals and regression, using your own course outline."
      },
      {
        q: "My student gets lost in the wording. Can you help with that?",
        a: "Yes. We practise turning the sentence into a plan first: what is being chosen, whether order matters, and whether anything can repeat."
      }
    ],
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
    metaTitle: "French Tutor | Core French, Grade 9 to 12",
    metaDescription:
      "Online French tutoring for FSF1D, FSF2D, FSF3U and FSF4U Core French: speaking, verbs, listening and essays. Call (437) 777-4828.",
    h1: "Core French tutoring for Grade 9 to 12",
    intro:
      "Core French marks four things: listening, speaking, reading and writing. In a class of thirty, each student gets very little time to speak, so our lessons are partly in French from the first week, at a level the student can follow.",
    coursesHeading: "French courses we tutor",
    courses: [
      {
        code: "FSF1D",
        name: "Grade 9 Core French",
        text: "Everyday conversation, the present tense and the passé composé, and answering a question without a script."
      },
      {
        code: "FSF2D",
        name: "Grade 10 Core French",
        text: "Using past and future tenses together, replacing nouns with pronouns, and writing more than a few sentences."
      },
      {
        code: "FSF3U",
        name: "Grade 11 Core French",
        text: "Longer readings, opinions with reasons, and the conditional and subjunctive."
      },
      {
        code: "FSF4U",
        name: "Grade 12 Core French",
        text: "Essays, literature and discussion in French, with closer attention to agreement and style."
      }
    ],
    question: {
      course: "Core French",
      topic: "past participle agreement",
      question: "Complete the sentence with the past participle of écrire: « La lettre que j’ai ___ est sur la table. »",
      steps: [
        { text: "Écrire takes avoir in the passé composé, and its past participle is écrit." },
        {
          text: "With avoir, the participle usually stays as it is. It changes when the direct object comes before the verb."
        },
        { text: "Ask what was written. The answer is la lettre, and que stands in for it, ahead of j’ai écrit." },
        { text: "La lettre is feminine and singular, so add an e." }
      ],
      answer: "La lettre que j’ai écrite est sur la table.",
      watch:
        "Making it agree with the person speaking. That's the rule for être. With avoir, only a direct object that comes first can change the ending."
    },
    notesHeading: "What we work on most",
    notes: [
      {
        title: "Speaking",
        body: "Every lesson includes a short conversation about something the class is covering. It feels awkward at first, which is normal, and it's the best preparation for an oral test."
      },
      {
        title: "Verbs",
        body: "Most mistakes in written French are verb endings and agreement. We drill the ones the student gets wrong and leave the rest alone."
      },
      {
        title: "Listening",
        body: "We use short recordings, played more than once, with questions about the main idea before the details."
      }
    ],
    faqs: [
      {
        q: "Are lessons in French or in English?",
        a: "Both. The tutor speaks as much French as the student can follow and explains grammar in English when that’s quicker."
      },
      {
        q: "Can you help with an oral presentation?",
        a: "Yes. We check the script for mistakes, then practise saying it until the student can do it from short notes."
      },
      {
        q: "Do you tutor French Immersion or Extended French?",
        a: "Ask when you call. Tell us the course code and what the class is reading, and we’ll tell you whether we have a tutor for it."
      }
    ],
    related: [
      { label: "All subjects", href: "/subjects" },
      { label: "About our lessons", href: "/about" }
    ]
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
      "One wrong character can stop a program, and it's hard to find on your own the night before it's due. We read the code with the student, find the line where it stops doing what they expect, and have them make the fix.",
    coursesHeading: "Programming courses we tutor",
    courses: [
      {
        code: "ICS3U",
        name: "Grade 11 Computer Science",
        text: "Variables, conditions, loops, lists and functions. We can start from the very first program."
      },
      {
        code: "ICS4U",
        name: "Grade 12 Computer Science",
        text: "Classes and objects, recursion, sorting and searching, files, and one larger project."
      },
      {
        name: "First-year university programming",
        text: "Introductory courses in Python, Java or C, then data structures."
      }
    ],
    question: {
      course: "ICS3U",
      topic: "finding a bug",
      question:
        "This function should count the numbers over a limit. Given [9, 4, 7, 8] and a limit of 5, it prints 2. What is wrong with it?",
      steps: [
        { text: "Work out the right answer by hand first. 9, 7 and 8 are over 5, so it should print 3." },
        { text: "Write down every value the loop uses. range(1, 4) gives 1, 2 and 3." },
        { text: "Python counts positions from 0, so nums[0] is never checked. That's the 9." },
        {
          text: "Start the loop at 0. Better still, write “for n in nums” and there's no position to get wrong."
        }
      ],
      answer: "Change range(1, len(nums)) to range(len(nums))",
      watch:
        "Changing things at random until the output looks right. A trace table takes two minutes and points to the exact line."
    },
    notesHeading: "How we teach programming",
    notes: [
      {
        title: "Planning on paper",
        body: "Before a project gets any code, we write down what goes in, what comes out and which piece to build and test first."
      },
      {
        title: "Explaining the code",
        body: "In-class tests ask students to write and explain code without help, so that's what we practise. Being able to say why a line is there is part of the lesson."
      }
    ],
    faqs: [
      {
        q: "Which programming language do you teach?",
        a: "Whichever one the class uses: Python, Java or C."
      },
      {
        q: "Can you help with a project that’s already started?",
        a: "Yes. We read what’s there and get one part working at a time. The student makes the changes, so they can explain the code when they hand it in."
      },
      {
        q: "Does my student need any experience?",
        a: "No. We can begin with the basics and use whatever software the class uses."
      }
    ],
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

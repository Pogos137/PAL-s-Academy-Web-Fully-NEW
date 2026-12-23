import type { ExampleFigure } from "@/components/figures/examples";
import type { QA } from "@/components/sections/FaqList";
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
  localHeading: string;
  local: string[];
  faqs: QA[];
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
      "Chemistry lessons for Toronto students in Grade 11, Grade 12 and first-year university. Lessons are online, one-on-one or in a group of three or four from the same course.",
    question: {
      course: "SCH4U",
      topic: "Hess's law",
      question:
        "Burning carbon to CO₂ releases 393.5 kJ/mol. Burning CO to CO₂ releases 283.0 kJ/mol. What is the enthalpy change when carbon burns only as far as CO?",
      steps: [
        {
          math: "C + O_{2} → CO_{2}   −393.5 kJ",
          text: "Keep this one as it is. Carbon is on the left, where the target equation needs it."
        },
        {
          math: "CO_{2} → CO + @f{1}{2}O_{2}   +283.0 kJ",
          text: "Reverse the second equation to put CO on the right. Reversing changes the sign."
        },
        {
          math: "C + @f{1}{2}O_{2} → CO",
          text: "Add the two. The CO₂ cancels, and so does half of the O₂."
        },
        { math: "Δ*H* = −393.5 + 283.0 = −110.5 kJ", text: "The enthalpies add the same way the equations did." }
      ],
      answer: "−110.5 kJ for each mole of CO",
      watch:
        "Reversing the equation and leaving the sign alone. That gives −676.5 kJ, which is more heat than carbon gives off when it burns completely, so it can't be right."
    },
    figure: "EnergyLevels",
    localHeading: "How a chemistry lesson runs",
    local: [
      "We start with the questions your student couldn’t finish that week. The tutor solves one, then your student does the next while the tutor watches. The slip is usually in a step nobody would think to mention, like a charge copied wrong or a mole ratio upside down.",
      "Then we move to what the class is covering, and the last ten minutes go to something older. Naming and mole calculations fade quickly, and both come back on the final exam.",
      "The order of units depends on the school, so we follow your student’s own outline. All five Grade 12 units are on the [SCH4U page](/subjects/sch4u-chemistry-tutoring), and Grade 11 is covered under [chemistry](/subjects/chemistry-tutoring)."
    ],
    faqs: [
      {
        q: "The chemistry test is next week. Can you help in time?",
        a: "Call today and we'll tell you whether we can place a tutor before then. If we can, the lessons go straight to the test topics."
      },
      {
        q: "Is there a chemistry group my student could join?",
        a: "PAL's Circle puts three or four students from the same chemistry course together with one tutor. Tell us the course and we'll let you know whether a group is starting."
      },
      {
        q: "Do you cover the chemistry unit in Grade 9 and 10 science?",
        a: "Yes. In SNC1W that's elements, compounds and the atom. In SNC2D it's chemical reactions, which is a good time to learn naming before Grade 11 depends on it."
      }
    ]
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
      "Physics lessons for Toronto students in SPH3U, SPH4U and first-year university. We teach online, one-on-one or as a small physics class of three or four students.",
    question: {
      course: "SPH4U",
      topic: "a collision in two dimensions",
      question:
        "A 1500 kg car heading east at 20 m/s hits a 2000 kg van heading north at 15 m/s, and they lock together. What is their velocity right after the collision?",
      steps: [
        {
          math: "*p*_{E} = 1500 × 20 = 30 000 kg·m/s",
          text: "Momentum is conserved in each direction on its own. Only the car is moving east."
        },
        { math: "*p*_{N} = 2000 × 15 = 30 000 kg·m/s", text: "Only the van is moving north." },
        {
          math: "*p* = @r{30 000^{2} + 30 000^{2}} = 42 400 kg·m/s",
          text: "The two are at right angles, so combine them with the Pythagorean theorem."
        },
        { math: "*v* = @f{42 400}{3500} = 12 m/s", text: "After the crash there is one object with a mass of 3500 kg." },
        {
          math: "tan *θ* = @f{30 000}{30 000},  *θ* = 45°",
          text: "The direction comes from the two parts of the momentum."
        }
      ],
      answer: "12 m/s, 45° north of east",
      watch:
        "Combining the speeds, 20 and 15, when it's the momenta that add. Energy won't work here either, because some of it goes into bending metal."
    },
    figure: "Collision",
    localHeading: "A physics class or a private lesson",
    local: [
      "In a PAL’s Circle physics class, everyone works on the same problem, compares diagrams and then finds out whose answer holds up. Seeing someone else’s wrong diagram is a good way to stop drawing it yourself.",
      "A private lesson is more direct. The tutor picks questions from the unit your student is on, watches how they set each one up, and steps in only when the work goes off track. If your student is more than one unit behind, start here and join a class later.",
      "The [SPH4U page](/subjects/sph4u-physics-tutoring) goes through the Grade 12 units, and the [physics page](/subjects/physics-tutoring) covers Grade 11."
    ],
    faqs: [
      {
        q: "Do you run physics classes in Toronto, or only private lessons?",
        a: "Both, online. PAL's Circle is three or four students in the same physics course with one tutor, which is close to a small class. Private lessons suit a student who has fallen behind."
      },
      {
        q: "My student follows the lesson and then freezes on the test. Why?",
        a: "Homework questions come at the end of a section, so the student already knows which equation to use. A test takes that hint away. We practise with questions pulled from different units so the choosing gets practised too."
      }
    ]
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
      "Math lessons for Toronto students from Grade 9 through MHF4U and MCV4U, and for first-year calculus, linear algebra and statistics.",
    question: {
      course: "MHF4U",
      topic: "a trig identity",
      question: "Prove that `@f{sin 2*x*}{1 + cos 2*x*} = tan *x*`.",
      steps: [
        { math: "@f{sin 2*x*}{1 + cos 2*x*}", text: "Start with the more complicated side, and leave the other side alone." },
        {
          math: "= @f{2 sin *x* cos *x*}{1 + (2 cos^{2} *x* − 1)}",
          text: "Replace both double angles. There are three ways to write `cos 2*x*`, and this one gets rid of the 1."
        },
        { math: "= @f{2 sin *x* cos *x*}{2 cos^{2} *x*}", text: "The 1 and the −1 cancel." },
        { math: "= @f{sin *x*}{cos *x*} = tan *x*", text: "Divide the top and bottom by `2 cos *x*`." }
      ],
      answer: "The left side equals `tan *x*`, so the identity is true",
      watch:
        "Moving terms across the equals sign, as if the statement were already known to be true. Work on one side until it turns into the other."
    },
    figure: "Identity",
    localHeading: "What math lessons look like at each grade",
    local: [
      "A Grade 9 class can hold students who are two years apart in what they know. We start from where your student is, and extra algebra that year pays off in MPM2D.",
      "By Grade 11 the trouble is often older than the course. A student who can’t factor quickly will find every unit of MCR3U slow, so we fix the factoring while keeping up with the class.",
      "In Grade 12 we tutor [MHF4U](/subjects/advanced-functions-tutoring), [MCV4U](/subjects/calculus-vectors-tutoring) and [MDM4U](/subjects/data-management-tutoring). A student taking two of them at once can have a lesson for each, or split one lesson between them in a quiet week."
    ],
    faqs: [
      {
        q: "How long does it take to catch up in math?",
        a: "It depends how far back the gap goes. One missed unit can take a few lessons. If the trouble started in Grade 9 or 10, plan on weekly lessons for a term, and we’ll tell you as we go whether it’s closing."
      },
      {
        q: "Can a math tutor help with physics too?",
        a: "Sometimes. If the trouble in physics is really rearranging equations or trigonometry, math lessons will help both. If it's the physics itself, we'd look for a [physics tutor](/tutoring/toronto/physics)."
      }
    ]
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
      "Chemistry lessons for Mississauga students, from the chemistry unit in Grade 10 science to SCH4U and first-year university.",
    question: {
      course: "SCH3U",
      topic: "a titration",
      question:
        "It takes 18.6 mL of 0.150 mol/L sodium hydroxide to neutralize 25.0 mL of sulfuric acid. What is the concentration of the acid?",
      steps: [
        {
          math: "H_{2}SO_{4} + 2 NaOH → Na_{2}SO_{4} + 2 H_{2}O",
          text: "Sulfuric acid gives up two H⁺, so each molecule needs two units of NaOH."
        },
        { math: "*n*(NaOH) = 0.150 × 0.0186 = 0.00279 mol", text: "Change millilitres to litres first. 18.6 mL is 0.0186 L." },
        {
          math: "*n*(H_{2}SO_{4}) = @f{0.00279}{2} = 0.001395 mol",
          text: "Half as many moles of acid as base. Keep the extra digit until the end."
        },
        { math: "*c* = @f{0.001395}{0.0250} = 0.0558 mol/L", text: "Divide by the volume of the acid, which is the thing we want the concentration of." }
      ],
      answer: "0.0558 mol/L",
      watch:
        "Reaching for the dilution formula, `*c*_{1}*V*_{1} = *c*_{2}*V*_{2}`. It knows nothing about the 2 in the equation, so the answer comes out twice as big."
    },
    figure: "Burette",
    localHeading: "If titrations feel like a trick",
    local: [
      "The example above is from Grade 11, and it still catches students in SCH4U. The fix is usually in [SCH3U](/subjects/chemistry-tutoring): write the balanced equation, find moles, then think about volume. After that, the [SCH4U units](/subjects/sch4u-chemistry-tutoring) on acids make a lot more sense.",
      "We also tutor the chemistry unit in Grade 10 science, which is where balancing equations starts. A few lessons then can save a lot of repair work the next year."
    ],
    faqs: [
      {
        q: "Can you work from the review package the teacher gave out?",
        a: "Yes, and it's the best thing to bring. The tutor uses it to find the topics that need time and skips the ones that don't."
      },
      {
        q: "My student missed two weeks of chemistry. How do they catch up?",
        a: "We teach the missed lessons first, starting with whatever the class is using right now. For a short stretch, two lessons a week works better than one."
      },
      {
        q: "Does the tutor need the textbook?",
        a: "It helps. Send us the title or a few photos of the chapter, so the examples match what your student sees in class."
      }
    ]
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
      "We tutor physics for Mississauga students in Grade 11, Grade 12 and first-year university. Lessons are online, 60 minutes a week, one-on-one or in a group of three or four.",
    question: {
      course: "SPH3U",
      topic: "a mixed circuit",
      question:
        "A 4.0 Ω resistor is in series with two resistors in parallel, 6.0 Ω and 3.0 Ω. The battery is 12 V. How much current goes through the 3.0 Ω resistor?",
      steps: [
        {
          math: "*R*_{p} = @f{6.0 × 3.0}{6.0 + 3.0} = 2.0 Ω",
          text: "Combine the parallel pair first. The result is always smaller than either resistor."
        },
        { math: "*R*_{T} = 4.0 + 2.0 = 6.0 Ω", text: "Now everything is in series, so add." },
        {
          math: "*I* = @f{12 V}{6.0 Ω} = 2.0 A",
          text: "This is the current leaving the battery. All of it passes through the 4.0 Ω resistor."
        },
        { math: "*V*_{p} = 2.0 × 2.0 = 4.0 V", text: "Both branches of the parallel pair have this voltage across them." },
        {
          math: "*I*_{3} = @f{4.0 V}{3.0 Ω} = 1.3 A",
          text: "The 6.0 Ω branch carries the other 0.7 A. Together they make 2.0 A, which checks out."
        }
      ],
      answer: "1.3 A",
      watch:
        "Putting the full 12 V across the 3.0 Ω resistor. The 4.0 Ω resistor has already used 8 V of it."
    },
    figure: "Circuit",
    localHeading: "How our tutors teach physics",
    local: [
      "Every word problem gets the same routine: sketch it, list what’s given, name what’s missing, then choose the equation. It feels slow for the first few weeks. Later it’s what gets a student started on a question they’ve never seen.",
      "Electricity is often the last unit in SPH3U, so it gets squeezed in just before the exam. If your student's class is heading that way, a couple of early lessons on circuits leave more time for review in January or June.",
      "Our [SPH4U page](/subjects/sph4u-physics-tutoring) lists what the Grade 12 course covers, and the [physics page](/subjects/physics-tutoring) has the Grade 11 units."
    ],
    faqs: [
      {
        q: "How do online physics lessons work when every question needs a diagram?",
        a: "The tutor and student draw on the same screen. The student does most of the drawing, because that's what the test will ask for."
      },
      {
        q: "How can a Grade 10 student get ready for SPH3U?",
        a: "Practise rearranging equations, sine and cosine, and finding the slope of a graph. All three come up in the first unit, and we can cover them in a few lessons over the summer."
      },
      {
        q: "Is it worth starting close to the exam?",
        a: "Yes, if we choose carefully. We’d use the time on the two or three units worth the most marks, and leave the ones your student already knows."
      }
    ]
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
      "Weekly math lessons for Mississauga students, from Grade 9 to MHF4U and MCV4U, and for first-year calculus.",
    question: {
      course: "MCR3U",
      topic: "an arithmetic series",
      question:
        "The first row of a theatre has 20 seats. Every row after it has 2 more than the row in front. There are 30 rows. How many seats are there altogether?",
      steps: [
        {
          math: "20,  22,  24,  …",
          text: "The same amount is added each time, so the rows form an arithmetic sequence with `*a* = 20` and `*d* = 2`."
        },
        { math: "*t*_{30} = 20 + (30 − 1)(2) = 78", text: "Find the last row. By row 30 the 2 has been added 29 times." },
        {
          math: "*S*_{30} = @f{30}{2}(20 + 78)",
          text: "Pair the first row with the last, the second with the second last, and so on. Each pair has 98 seats, and there are 15 pairs."
        },
        { math: "*S*_{30} = 15 × 98 = 1470", text: "The question asks for the total, so use the series formula and not the sequence one." }
      ],
      answer: "1470 seats",
      watch:
        "Multiplying the 2 by 30 instead of 29. Test the formula on row 2, which has to come out as 22."
    },
    figure: "Theatre",
    localHeading: "A weekly math program",
    local: [
      "Each student has one tutor and a plan based on the course outline from school. After every lesson there’s about half an hour of practice, picked from whatever went wrong that week, and the next lesson opens with it.",
      "MCR3U is the course to get right. Exponent rules, function notation and trigonometry are all taught there once and then assumed in the first weeks of [MHF4U](/subjects/advanced-functions-tutoring). If Grade 12 math starts badly, we look there first.",
      "Students in [MCV4U](/subjects/calculus-vectors-tutoring) and [MDM4U](/subjects/data-management-tutoring) follow the same routine with their own outlines."
    ],
    faqs: [
      {
        q: "Is this a weekly math program or drop-in help?",
        a: "Weekly. Your student has one tutor, one time slot and a plan based on their course outline. We don't offer single drop-in lessons."
      },
      {
        q: "Do you help students get ready for the Grade 9 EQAO test?",
        a: "Yes. In the weeks before it we add practice questions to the regular MTH1W lessons."
      },
      {
        q: "Which is better for math, private lessons or a group?",
        a: "Private lessons if there are gaps from earlier grades, since those are different for every student. A group is a good fit when everyone is on the same unit and wants regular practice."
      }
    ]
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
      "Chemistry tutoring for Markham students in SCH3U, SCH4U, summer school and first-year university. Online, one-on-one or small group. (437) 777-4828.",
    intro:
      "Chemistry lessons for Markham students in SCH3U, SCH4U and first-year university. Some need to rebuild a unit and others want to move an 85 up. The lessons look different, so tell us which one it is.",
    question: {
      course: "SCH4U",
      topic: "standard cell potential",
      question:
        "A galvanic cell has a zinc electrode in 1.0 mol/L Zn²⁺ and a silver electrode in 1.0 mol/L Ag⁺. What is its standard cell potential?",
      steps: [
        {
          math: "Ag^{+} + e^{−} → Ag   +0.80 V",
          text: "Look up both reduction potentials. Silver's is higher, so silver ions are reduced at the cathode."
        },
        { math: "Zn → Zn^{2+} + 2 e^{−}", text: "Zinc's is lower, at −0.76 V. It is oxidized at the anode." },
        {
          math: "2 Ag^{+} + Zn → 2 Ag + Zn^{2+}",
          text: "Zinc gives up two electrons and each silver ion takes one, so double the silver equation."
        },
        {
          math: "*E*° = 0.80 − (−0.76) = 1.56 V",
          text: "Cathode minus anode. Leave 0.80 V alone, because a potential doesn't grow when there is more silver."
        }
      ],
      answer: "1.56 V",
      watch: "Doubling the 0.80 V because the silver equation was doubled. That gives 2.36 V."
    },
    figure: "GalvanicCell",
    localHeading: "Strong marks and summer courses",
    local: [
      "For a student already in the 80s, more worksheets rarely help. We go through a returned test and sort every lost mark into not knowing, not explaining or not finishing. Each of those needs different practice.",
      "If your student is taking SCH3U or SCH4U in summer school, tests come every few days and one lesson a week won’t keep up. We suggest a few lessons on moles and naming in June, then two or three a week while the course runs.",
      "The high school units are on the [SCH4U page](/subjects/sch4u-chemistry-tutoring), and first-year topics are under [university chemistry](/subjects/university-chemistry-tutoring)."
    ],
    faqs: [
      {
        q: "Can lessons start before the course does?",
        a: "Yes. A few weeks is enough to review naming, balancing and moles, and to see the first unit once before the class gets there."
      },
      {
        q: "Which suits chemistry better, one-on-one or a group?",
        a: "One-on-one if there's a unit to rebuild. A group of three or four works when everyone is keeping up and wants more practice, partly because they learn from each other's mistakes."
      }
    ]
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
      "Physics lessons for Vaughan students in SPH3U, SPH4U and first-year university. Join from home in Woodbridge, Maple or Thornhill, on your own or with two or three others from the same course.",
    question: {
      course: "SPH4U",
      topic: "energy in a spring",
      question:
        "A 0.50 kg block slides at 3.0 m/s across a frictionless floor into a spring with `*k* = 200 N/m`. How far does the spring compress?",
      steps: [
        { math: "*E*_{k} = @f{1}{2}(0.50)(3.0)^{2} = 2.25 J", text: "Before the block touches the spring, all of the energy is in its motion." },
        {
          math: "@f{1}{2}*kx*^{2} = 2.25 J",
          text: "At the furthest point the block has stopped, so the spring holds all of it."
        },
        { math: "*x*^{2} = @f{2(2.25)}{200} = 0.0225 m^{2}", text: "Rearrange before using the calculator." },
        { math: "*x* = 0.15 m", text: "15 cm is a believable distance for a spring. An answer like 15 m would mean a slip in the algebra." }
      ],
      answer: "0.15 m, or 15 cm",
      watch:
        "Using `*F* = *kx*` with the block's weight. Nothing here is pushing with a constant force, and the energy route avoids the question of force altogether."
    },
    figure: "Spring",
    localHeading: "Physics for York Region students",
    local: [
      "Maple High School, Tommy Douglas, St. Jean de Brebeuf and the other Vaughan high schools all teach the same SPH4U course, but each teacher writes and marks their own tests. Bring one that has been returned to the first lesson. It shows how much working your student's teacher expects and where the marks went.",
      "The first SPH4U unit, dynamics, reuses nearly everything from [Grade 11 forces](/subjects/physics-tutoring). If free-body diagrams were shaky last year, that’s where the first two or three lessons go.",
      "All five Grade 12 units are described on the [SPH4U page](/subjects/sph4u-physics-tutoring). For help in other subjects, see [tutoring in Vaughan](/tutoring/vaughan)."
    ],
    faqs: [
      {
        q: "What happens in the first physics lesson?",
        a: "The tutor goes through a returned test with your student, asks them to talk through one question out loud, and agrees with them on what to work on first."
      },
      {
        q: "Which SPH4U topics should we leave the most time for?",
        a: "Momentum in two dimensions and the fields unit. Both depend on vectors, and both come up again on the exam."
      },
      {
        q: "Can my student keep the same physics tutor from Grade 11 to Grade 12?",
        a: "We try to arrange it, and it helps when it works out because the tutor already knows what was hard the year before. It depends on the tutor's availability."
      }
    ]
  }
];

export const intersectionPath = (x: Intersection) => `/tutoring/${x.citySlug}/${x.subject}`;

export function getIntersection(citySlug: string, subject: string): Intersection | undefined {
  return intersections.find((x) => x.citySlug === citySlug && x.subject === subject);
}

export const intersectionParams = intersections.map((x) => ({ city: x.citySlug, subject: x.subject }));

export const intersectionsForCity = (citySlug: string) => intersections.filter((x) => x.citySlug === citySlug);

export const intersectionsForSubjectSlug = (slug: string) => intersections.filter((x) => x.subjectSlug === slug);

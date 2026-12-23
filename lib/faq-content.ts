// The only place FAQ copy lives. app/faq/page.tsx shows all of it, with FAQPage
// structured data built from the same array. The homepage shows the few named below:
// the ones it doesn't already answer.
//
// Questions here are about PAL's Academy and how our tutoring works. Nothing about
// university admissions, course selection or other schools' rules: people should get
// those from the official source. Prices are quoted by phone, so no figure or price
// comparison belongs here either.

export type Faq = { id: string; q: string; a: string };

export const faqs: Faq[] = [
  {
    id: "homework",
    q: "Do you help with homework?",
    a: "Yes. Students can bring homework, assignments and test reviews to any lesson. The tutor works through it with them so they can do the next one on their own."
  },
  {
    id: "subjects",
    q: "What subjects do you cover?",
    a: "Math, statistics, chemistry, physics, biology, computer science and French. The [subjects page](/subjects) lists every course."
  },
  {
    id: "grade-levels",
    q: "What grade levels do you teach?",
    a: "Grade 9 through Grade 12, and first-year university."
  },
  {
    id: "ontario-curriculum",
    q: "Do you tutor Ontario curriculum courses?",
    a: "Yes. We tutor by course code, so a student in SCH4U works on the SCH4U units in the order their own teacher is covering them."
  },
  {
    id: "group",
    q: "Do you offer group sessions?",
    a: "Yes. PAL’s Circle is a group of three or four students in the same grade and the same subject, with one tutor. Four is the most we put in a group."
  },
  {
    id: "switch-tutors",
    q: "Can we switch tutors if it’s not a good fit?",
    a: "Yes, at no cost. Tell us and we will match the student with someone else."
  },
  {
    id: "university",
    q: "Do you tutor university students?",
    a: "Yes, in first-year courses: calculus, linear algebra, statistics, chemistry, physics, biology and programming."
  },
  {
    id: "setup",
    q: "What does a student need for an online lesson?",
    a: "A laptop or tablet with a camera and microphone, a stable internet connection, and their class notes. We send the link before the first lesson."
  }
];

const HOMEPAGE_IDS = ["homework", "ontario-curriculum", "switch-tutors"];

export const homepageFaqs = faqs.filter((f) => HOMEPAGE_IDS.includes(f.id));

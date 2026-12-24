// The only questions and answers on the site. app/faq/page.tsx shows them, with FAQPage
// structured data built from the same array. One or two short sentences each.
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
    a: "Yes. Students can bring homework, assignments and test reviews to any lesson."
  },
  {
    id: "subjects",
    q: "What subjects do you cover?",
    a: "Math, statistics, chemistry, physics, biology, computer science and French. [See all courses](/subjects)."
  },
  {
    id: "grade-levels",
    q: "What grade levels do you teach?",
    a: "Grade 9 to 12 and first-year university."
  },
  {
    id: "ontario-curriculum",
    q: "Do you tutor Ontario curriculum courses?",
    a: "Yes. All of our high school courses follow the Ontario curriculum."
  },
  {
    id: "group",
    q: "Do you offer group sessions?",
    a: "Yes. PAL’s Circle is three or four students in the same grade and subject, with one tutor."
  },
  {
    id: "switch-tutors",
    q: "Can we switch tutors if it’s not a good fit?",
    a: "Yes, at no cost."
  },
  {
    id: "university",
    q: "Do you tutor university students?",
    a: "Yes, in first-year [calculus and linear algebra](/subjects/university-math-tutoring), statistics, [chemistry](/subjects/university-chemistry-tutoring), [physics](/subjects/university-physics-tutoring), biology and programming."
  },
  {
    id: "setup",
    q: "What does a student need for an online lesson?",
    a: "A laptop or tablet with a camera and microphone, and a stable internet connection."
  }
];

// Every course we tutor, grouped by subject. Drives the contents list on /subjects,
// the short list on the homepage and the course lists on the city pages.

/** The cloth each subject's book is bound in. The colours are in globals.css. */
export type SubjectKey = "math" | "chemistry" | "physics" | "biology" | "statistics" | "cs" | "french";

export type Course = {
  grade: string;
  name: string;
  /** Ontario course code. Left out for first-year university courses. */
  code?: string;
  href: string;
};

export type Subject = { key: SubjectKey; name: string; href: string; courses: Course[] };

const math = "/subjects/math-tutoring";
const chem = "/subjects/chemistry-tutoring";
const phys = "/subjects/physics-tutoring";
const bio = "/subjects/biology-tutoring";
const stats = "/subjects/data-management-tutoring";
const fr = "/subjects/french-tutoring";
const cs = "/subjects/computer-science-tutoring";
const uniMath = "/subjects/university-math-tutoring";
export const SCIENCE_HREF = "/subjects/science-tutoring";

const G9 = "Grade 9";
const G10 = "Grade 10";
const G11 = "Grade 11";
const G12 = "Grade 12";
const U = "First year";

export const subjects: Subject[] = [
  {
    key: "math",
    name: "Math",
    href: math,
    courses: [
      { grade: G9, name: "Mathematics", code: "MTH1W", href: math },
      { grade: G10, name: "Principles of Mathematics", code: "MPM2D", href: math },
      { grade: G11, name: "Functions", code: "MCR3U", href: math },
      { grade: G12, name: "Advanced Functions", code: "MHF4U", href: "/subjects/advanced-functions-tutoring" },
      { grade: G12, name: "Calculus and Vectors", code: "MCV4U", href: "/subjects/calculus-vectors-tutoring" },
      { grade: U, name: "Calculus", href: uniMath },
      { grade: U, name: "Linear algebra", href: uniMath }
    ]
  },
  {
    key: "chemistry",
    name: "Chemistry",
    href: chem,
    courses: [
      { grade: G9, name: "Science", code: "SNC1W", href: SCIENCE_HREF },
      { grade: G10, name: "Science", code: "SNC2D", href: SCIENCE_HREF },
      { grade: G11, name: "Chemistry", code: "SCH3U", href: chem },
      { grade: G12, name: "Chemistry", code: "SCH4U", href: "/subjects/sch4u-chemistry-tutoring" },
      { grade: U, name: "General and organic chemistry", href: "/subjects/university-chemistry-tutoring" }
    ]
  },
  {
    key: "physics",
    name: "Physics",
    href: phys,
    courses: [
      { grade: G11, name: "Physics", code: "SPH3U", href: phys },
      { grade: G12, name: "Physics", code: "SPH4U", href: "/subjects/sph4u-physics-tutoring" },
      { grade: U, name: "Physics", href: "/subjects/university-physics-tutoring" }
    ]
  },
  {
    key: "biology",
    name: "Biology",
    href: bio,
    courses: [
      { grade: G11, name: "Biology", code: "SBI3U", href: bio },
      { grade: G12, name: "Biology", code: "SBI4U", href: "/subjects/sbi4u-biology-tutoring" },
      { grade: U, name: "Biology", href: bio }
    ]
  },
  {
    key: "statistics",
    name: "Statistics",
    href: stats,
    courses: [
      { grade: G12, name: "Data Management", code: "MDM4U", href: stats },
      { grade: U, name: "Statistics", href: stats }
    ]
  },
  {
    key: "cs",
    name: "Computer science",
    href: cs,
    courses: [
      { grade: G11, name: "Computer Science", code: "ICS3U", href: cs },
      { grade: G12, name: "Computer Science", code: "ICS4U", href: cs },
      { grade: U, name: "Python, Java and C", href: cs }
    ]
  },
  {
    key: "french",
    name: "French",
    href: fr,
    courses: [
      { grade: G9, name: "Core French", code: "FSF1D", href: fr },
      { grade: G10, name: "Core French", code: "FSF2D", href: fr },
      { grade: G11, name: "Core French", code: "FSF3U", href: fr },
      { grade: G12, name: "Core French", code: "FSF4U", href: fr }
    ]
  }
];

/** The Grade 12 courses, for the homepage. */
export const grade12: Course[] = subjects.flatMap((s) => s.courses.filter((c) => c.grade === G12));

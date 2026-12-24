import Link from "next/link";
import PhoneLink from "@/components/ui/PhoneLink";
import Wordmark from "@/components/ui/Wordmark";
import { PORTAL_ENABLED } from "@/lib/feature-flags";
import { EMAIL, EMAIL_HREF, REQUEST_HREF, REQUEST_LABEL } from "@/lib/site";

// These links repeat on every page, so they tell Google which page owns a term
// more loudly than any link inside the text does. Keep one page per term:
// plain subject names go to the subject pages, course codes go to the
// course-code pages, and "<subject> tutoring in <city>" goes to the city pages.
// The footer is also the only place that lists the city pages.
const cols = [
  {
    title: "Subjects",
    links: [
      { href: "/subjects/math-tutoring", label: "Math" },
      { href: "/subjects/science-tutoring", label: "Science, Grade 9 and 10" },
      { href: "/subjects/chemistry-tutoring", label: "Chemistry" },
      { href: "/subjects/physics-tutoring", label: "Physics" },
      { href: "/subjects/biology-tutoring", label: "Biology" },
      { href: "/subjects/french-tutoring", label: "French" },
      { href: "/subjects/computer-science-tutoring", label: "Computer science" },
      { href: "/subjects/university-math-tutoring", label: "University math" },
      { href: "/subjects/university-chemistry-tutoring", label: "University chemistry" },
      { href: "/subjects/university-physics-tutoring", label: "University physics" }
    ]
  },
  {
    title: "Grade 12 courses",
    links: [
      { href: "/subjects/advanced-functions-tutoring", label: "MHF4U Advanced Functions" },
      { href: "/subjects/calculus-vectors-tutoring", label: "MCV4U Calculus and Vectors" },
      { href: "/subjects/data-management-tutoring", label: "MDM4U Data Management" },
      { href: "/subjects/sch4u-chemistry-tutoring", label: "SCH4U Chemistry" },
      { href: "/subjects/sph4u-physics-tutoring", label: "SPH4U Physics" },
      { href: "/subjects/sbi4u-biology-tutoring", label: "SBI4U Biology" }
    ]
  },
  {
    title: "PAL’s Academy",
    links: [
      { href: REQUEST_HREF, label: REQUEST_LABEL },
      { href: "/about", label: "About" },
      { href: "/faq", label: "FAQ" },
      { href: "/careers", label: "Careers" },
      ...(PORTAL_ENABLED ? [{ href: "/auth/login", label: "Student login" }] : [])
    ]
  }
];

const cities = [
  { href: "/tutoring/toronto", label: "Tutoring in Toronto" },
  { href: "/tutoring/mississauga", label: "Tutoring in Mississauga" },
  { href: "/tutoring/vaughan", label: "Tutoring in Vaughan" },
  { href: "/tutoring/markham", label: "Tutoring in Markham" },
  { href: "/tutoring/brampton", label: "Tutoring in Brampton" },
  { href: "/tutoring/toronto/math", label: "Math tutoring in Toronto" },
  { href: "/tutoring/toronto/chemistry", label: "Chemistry tutoring in Toronto" },
  { href: "/tutoring/toronto/physics", label: "Physics tutoring in Toronto" },
  { href: "/tutoring/toronto/biology", label: "Biology tutoring in Toronto" },
  { href: "/tutoring/mississauga/math", label: "Math tutoring in Mississauga" },
  { href: "/tutoring/mississauga/chemistry", label: "Chemistry tutoring in Mississauga" },
  { href: "/tutoring/mississauga/physics", label: "Physics tutoring in Mississauga" },
  { href: "/tutoring/mississauga/biology", label: "Biology tutoring in Mississauga" },
  { href: "/tutoring/vaughan/math", label: "Math tutoring in Vaughan" },
  { href: "/tutoring/vaughan/physics", label: "Physics tutoring in Vaughan" },
  { href: "/tutoring/markham/chemistry", label: "Chemistry tutoring in Markham" }
];

export default function Footer() {
  return (
    <footer className="on-dark bg-ink-800 text-paper">
      <div className="wrap grid gap-x-10 gap-y-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1.45fr_0.9fr] lg:py-20">
        <div className="sm:col-span-2 lg:col-span-1">
          <Wordmark onDark className="h-9" />
          <p className="mt-5 max-w-[19rem] text-ink-300">
            Online tutoring for students in Toronto and across the GTA, Grade 9 to <span className="whitespace-nowrap">first-year</span> university.
          </p>
          <p className="mt-6">
            <PhoneLink className="text-2xl font-bold hover:text-clay-300" />
          </p>
          <p className="mt-1.5">
            <a href={EMAIL_HREF} className="break-words py-1 text-ink-300 hover:text-paper">
              {EMAIL}
            </a>
          </p>
        </div>

        {cols.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="text-base">{col.title}</h2>
            <ul className="mt-3">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-block py-1 text-base text-ink-300 hover:text-paper">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="wrap">
        <nav aria-label="Tutoring by city" className="border-t border-ink-600 py-7">
          <ul className="flex flex-wrap gap-x-6 gap-y-0.5">
            {cities.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-1 text-[0.95rem] text-ink-300 hover:text-paper">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink-600 py-6 text-[0.95rem] text-ink-300">
          <span>© {new Date().getFullYear()} PAL&rsquo;s Academy</span>
          <Link href="/privacy" className="py-1 hover:text-paper">Privacy</Link>
          <Link href="/terms" className="py-1 hover:text-paper">Terms</Link>
        </div>
      </div>
    </footer>
  );
}

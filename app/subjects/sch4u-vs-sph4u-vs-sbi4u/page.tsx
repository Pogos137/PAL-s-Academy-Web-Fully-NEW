import Link from "next/link";
import type { ReactNode } from "react";
import BookCover from "@/components/books/BookCover";
import CallToAction, { ContactButtons } from "@/components/sections/CallToAction";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { renderParagraph } from "@/components/ui/InlineLinks";
import { breadcrumbNode, graph } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { subjects } from "@/lib/subjects-content";

// What each Grade 12 science covers, side by side. Facts about the courses only: no
// verdict on which is harder, no advice on which to take, nothing about admissions.
// The units and sample questions come from each course's own page.

const PATH = "/subjects/sch4u-vs-sph4u-vs-sbi4u";
const trail = [
  { name: "Subjects", path: "/subjects" },
  { name: "SCH4U, SPH4U and SBI4U", path: PATH }
];

export const metadata = buildMetadata({
  title: "SCH4U vs SPH4U vs SBI4U: The Difference",
  description:
    "SCH4U is Grade 12 chemistry, SPH4U is physics and SBI4U is biology. Compare the units, the math and a typical question from each course.",
  path: PATH
});

const courses = [
  {
    slug: "sch4u-chemistry-tutoring",
    math: "Algebra, logarithms for pH, and quadratics in equilibrium questions.",
    ask: "Calculate an amount, or predict what a reaction makes."
  },
  {
    slug: "sph4u-physics-tutoring",
    math: "Algebra, trigonometry and vectors.",
    ask: "Draw the situation, then solve for a number."
  },
  {
    slug: "sbi4u-biology-tutoring",
    math: "Very little. Mostly growth rates in population dynamics.",
    ask: "Explain a process, step by step."
  }
].map((c) => {
  const page = subjects.find((s) => s.slug === c.slug)!;
  const [code, subject] = page.name.split(" ");
  return { ...c, code, subject, href: `/subjects/${c.slug}`, book: page.book, units: page.courses[0].units!, question: page.question.question };
});
type Course = (typeof courses)[number];

const rows: { name: string; cell: (c: Course) => ReactNode }[] = [
  {
    name: "Units",
    cell: (c) => (
      <ul className="space-y-1.5">
        {c.units.map((u) => (
          <li key={u.name}>{u.name}</li>
        ))}
      </ul>
    )
  },
  { name: "Math", cell: (c) => c.math },
  { name: "Most questions ask you to", cell: (c) => c.ask },
  {
    name: "A typical question",
    cell: (c) => (
      <>
        {renderParagraph(c.question)}{" "}
        <Link href={c.href} className="link whitespace-nowrap">
          {c.code} solution
        </Link>
      </>
    )
  }
];

export default function CompareSciencesPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode(trail))} />

      <section>
        <div className="wrap grid items-end gap-x-16 gap-y-10 pt-6 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_27rem] lg:pt-12 xl:gap-x-20">
          <div className="lg:self-center lg:pb-16">
            <Breadcrumbs trail={trail} />
            <h1 className="h1-long mt-4 lg:mt-5">The difference between SCH4U, SPH4U and SBI4U</h1>
            <div className="lead mt-5 max-w-[38rem] space-y-2 text-ink-600">
              <p>SCH4U is Grade&nbsp;12 chemistry: what substances are made of and how they react.</p>
              <p>SPH4U is Grade&nbsp;12 physics: motion, forces, fields and light.</p>
              <p>SBI4U is Grade&nbsp;12 biology: how cells, bodies and populations work.</p>
            </div>
            <ContactButtons className="mt-8" />
          </div>
          <div className="flex max-w-[27rem] items-end gap-5 pr-2 pt-2 lg:gap-6">
            {courses.map((c) => (
              <BookCover key={c.code} book={c.book} title={c.code} line={c.subject} className="cover-small min-w-0 flex-1" />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="wrap">
          <h2 className="h2">The three courses compared</h2>
          {/* On a phone the columns stack, so every cell carries its course code. */}
          <table role="table" className="mt-9 block w-full text-left md:table md:table-fixed">
            <thead role="rowgroup" className="hidden md:table-header-group">
              <tr role="row">
                <td className="w-[17%]" />
                {courses.map((c) => (
                  <th key={c.code} role="columnheader" scope="col" className="pb-5 pl-0 pr-8 align-bottom text-[1.375rem] leading-snug last:pr-0">
                    <Link href={c.href} className="link">
                      {c.code}
                    </Link>{" "}
                    {c.subject}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup" className="block md:table-row-group">
              {rows.map((r) => (
                <tr key={r.name} role="row" className="block border-t border-ink-300 py-6 md:table-row md:py-0">
                  <th role="rowheader" scope="row" className="block p-0 text-xl leading-snug md:table-cell md:py-6 md:pr-8 md:align-top md:text-[1.0625rem] md:leading-[1.6]">
                    {r.name}
                  </th>
                  {courses.map((c) => (
                    <td key={c.code} role="cell" className="mt-4 block p-0 text-ink-700 md:mt-0 md:table-cell md:py-6 md:pr-8 md:align-top md:last:pr-0">
                      <span className="block font-bold text-ink-800 md:hidden">
                        {c.code} {c.subject}
                      </span>
                      {r.cell(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="border-t border-ink-300 pt-6 text-ink-700">
            SCH4U1, SPH4U1 and SBI4U1 are the same courses. Some schools add the 1.
          </p>
        </div>
      </section>

      <CallToAction heading="Find a tutor for SCH4U, SPH4U or SBI4U" />
    </>
  );
}

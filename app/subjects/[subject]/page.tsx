import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { subjectFigures } from "@/components/figures/subjects";
import BookHeader from "@/components/sections/BookHeader";
import CallToAction from "@/components/sections/CallToAction";
import { faqSchema } from "@/components/sections/FaqList";
import FaqSection from "@/components/sections/FaqSection";
import WorkedQuestion from "@/components/sections/WorkedQuestion";
import JsonLd from "@/components/seo/JsonLd";
import { curly, renderParagraph } from "@/components/ui/InlineLinks";
import { intersectionPath, intersectionsForSubjectSlug } from "@/lib/intersections-content";
import { breadcrumbNode, graph, serviceNode } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { getSubject, subjectSlugs, type CourseOutline, type Unit } from "@/lib/subjects-content";
import { cn } from "@/lib/utils";

type Params = { subject: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return subjectSlugs.map((subject) => ({ subject }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const s = getSubject(params.subject);
  if (!s) return {};
  return buildMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/subjects/${s.slug}` });
}

function Units({ units, className }: { units: Unit[]; className?: string }) {
  return (
    <dl className={cn("space-y-3.5", className)}>
      {units.map((u) => (
        <div key={u.name} className="grid gap-x-8 gap-y-0.5 sm:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
          <dt className="font-bold leading-snug sm:pt-[0.15rem]">{u.name}</dt>
          <dd className="text-ink-700">{renderParagraph(u.text)}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A course set like a chapter on a contents page: its name, a row of dots, then its code. */
function Course({ course }: { course: CourseOutline }) {
  return (
    <li className="border-t border-ink-300 py-6 first:border-0 first:pt-0 last:pb-0">
      <h3 className="flex items-end gap-3 text-xl leading-snug sm:text-[1.375rem]">
        <span className="min-w-0">
          {course.href ? (
            <Link href={course.href} className="link">
              {course.name}
            </Link>
          ) : (
            course.name
          )}
        </span>
        {course.code && (
          <>
            <span aria-hidden="true" className="leader mb-[0.36em] flex-1 text-ink-400" />
            <span>{course.code}</span>
          </>
        )}
      </h3>
      {course.text && <p className="mt-2 max-w-[62ch] text-ink-700">{renderParagraph(course.text)}</p>}
      {course.units && <Units units={course.units} className="mt-4" />}
    </li>
  );
}

export default function SubjectPage({ params }: { params: Params }) {
  const s = getSubject(params.subject);
  if (!s) notFound();

  const path = `/subjects/${s.slug}`;
  const trail = [
    { name: "Subjects", path: "/subjects" },
    { name: s.name, path }
  ];
  const Figure = subjectFigures[s.figure];
  const [, code, course] = s.name.match(/^([A-Z]{3}\d[A-Z]) (.+)/) ?? [];
  const only = s.courses.length === 1 ? s.courses[0] : null;
  // "chemistry", but "French" and "SCH4U".
  const label = code ?? (s.name === "French" ? s.name : s.name.toLowerCase());

  // The city pages for this subject, unless the page already lists them.
  const related = [
    ...s.related,
    ...intersectionsForSubjectSlug(s.slug)
      .map((x) => ({ href: intersectionPath(x), label: `${x.subjectName} tutoring in ${x.city}` }))
      .filter((x) => !s.related.some((r) => r.href === x.href))
  ];

  return (
    <>
      <JsonLd
        data={graph(
          serviceNode({ name: `${s.name} tutoring`, serviceType: s.serviceType, description: s.metaDescription, path }),
          faqSchema(s.faqs),
          breadcrumbNode(trail)
        )}
      />

      <BookHeader
        trail={trail}
        heading={renderParagraph(s.h1)}
        intro={renderParagraph(s.intro)}
        book={s.book}
        title={code ?? s.name}
        line={course}
      />

      <section className="section bg-sand">
        <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <h2 className="h2">{curly(s.coursesHeading)}</h2>
          {only?.units ? (
            <Units units={only.units} className="space-y-5 text-lg" />
          ) : (
            <ul>
              {s.courses.map((c) => (
                <Course key={c.name} course={c} />
              ))}
            </ul>
          )}
        </div>
      </section>

      <WorkedQuestion question={s.question} figure={<Figure />} />

      <section className="section bg-sand">
        <div className="wrap">
          <h2 className="h2">{curly(s.notesHeading)}</h2>
          <div className="mt-8 flex flex-col gap-8 md:flex-row md:gap-12">
            {s.notes.map((n) => (
              <div key={n.title} className="max-w-[34rem] md:flex-1">
                <h3 className="h3">{curly(n.title)}</h3>
                <p className="mt-2 text-ink-700">{renderParagraph(n.body)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection heading={`Questions about ${label} tutoring`} items={s.faqs} linksHeading="Related pages" links={related} />

      <CallToAction
        heading={`Find a tutor for ${label}`}
        body="Tell us the unit you’re on and when the next test is. We’ll arrange a tutor and a weekly time."
      />
    </>
  );
}

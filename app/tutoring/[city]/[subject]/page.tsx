import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseList from "@/components/books/CourseList";
import { exampleFigures } from "@/components/figures/examples";
import BookHeader from "@/components/sections/BookHeader";
import CallToAction from "@/components/sections/CallToAction";
import { faqSchema } from "@/components/sections/FaqList";
import FaqSection from "@/components/sections/FaqSection";
import WorkedQuestion from "@/components/sections/WorkedQuestion";
import JsonLd from "@/components/seo/JsonLd";
import { renderParagraph } from "@/components/ui/InlineLinks";
import { subjects } from "@/lib/courses";
import {
  getIntersection,
  intersectionParams,
  intersectionPath,
  intersectionsForCity,
  intersectionsForSubjectSlug
} from "@/lib/intersections-content";
import { breadcrumbNode, graph, serviceNode } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

type Params = { city: string; subject: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return intersectionParams;
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const x = getIntersection(params.city, params.subject);
  if (!x) return {};
  return buildMetadata({ title: x.metaTitle, description: x.metaDescription, path: intersectionPath(x) });
}

export default function CitySubjectPage({ params }: { params: Params }) {
  const x = getIntersection(params.city, params.subject);
  if (!x) notFound();

  const path = intersectionPath(x);
  const subject = x.subjectName.toLowerCase();
  const trail = [
    { name: `Tutoring in ${x.city}`, path: `/tutoring/${x.citySlug}` },
    { name: x.subjectName, path }
  ];
  const Figure = exampleFigures[x.figure];
  const courses = subjects.find((s) => s.key === x.book)?.courses ?? [];
  const related = [
    { href: `/subjects/${x.subjectSlug}`, label: `All ${subject} courses` },
    { href: `/tutoring/${x.citySlug}`, label: `All subjects in ${x.city}` },
    ...intersectionsForCity(x.citySlug)
      .filter((o) => o.subject !== x.subject)
      .map((o) => ({ href: intersectionPath(o), label: `${o.subjectName} tutoring in ${o.city}` })),
    ...intersectionsForSubjectSlug(x.subjectSlug)
      .filter((o) => o.citySlug !== x.citySlug)
      .map((o) => ({ href: intersectionPath(o), label: `${o.subjectName} tutoring in ${o.city}` }))
  ];

  return (
    <>
      <JsonLd
        data={graph(
          serviceNode({
            name: `${x.subjectName} tutoring in ${x.city}`,
            serviceType: `${x.subjectName} tutoring`,
            description: x.metaDescription,
            path,
            city: x.city
          }),
          faqSchema(x.faqs),
          breadcrumbNode(trail)
        )}
      />

      <BookHeader
        trail={trail}
        heading={x.h1 ?? `${x.subjectName} tutoring in ${x.city}`}
        intro={renderParagraph(x.intro)}
        book={x.book}
        title={x.subjectName}
      />

      <section className="section bg-sand">
        <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <h2 className="h2">{x.subjectName} courses</h2>
          <CourseList courses={courses} />
        </div>
      </section>

      <WorkedQuestion question={x.question} figure={<Figure />} />

      <section className="section bg-sand">
        <div className="wrap grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <h2 className="h2">{x.localHeading}</h2>
          <div className="max-w-[65ch] space-y-4 text-lg text-ink-700">
            {x.local.map((p) => (
              <p key={p}>{renderParagraph(p)}</p>
            ))}
          </div>
        </div>
      </section>

      <FaqSection heading={`Questions about ${subject} tutoring`} items={x.faqs} linksHeading="Related pages" links={related} />

      <CallToAction
        heading={`Find a ${subject} tutor in ${x.city}`}
        body="Send us the course code and the last test mark. We’ll arrange a tutor and a weekly time."
      />
    </>
  );
}

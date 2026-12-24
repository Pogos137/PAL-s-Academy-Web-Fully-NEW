import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookStack from "@/components/books/BookStack";
import { cityFigures } from "@/components/figures/cities";
import CallToAction, { ContactButtons } from "@/components/sections/CallToAction";
import WorkedQuestion from "@/components/sections/WorkedQuestion";
import JsonLd from "@/components/seo/JsonLd";
import { curly, renderParagraph } from "@/components/ui/InlineLinks";
import { SCIENCE_HREF, subjects } from "@/lib/courses";
import { intersectionPath, intersectionsForCity } from "@/lib/intersections-content";
import { getLocation, locationSlugs, type Area, type SchoolList } from "@/lib/locations-content";
import { breadcrumbNode, graph, serviceNode } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

type Params = { city: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return locationSlugs.map((city) => ({ city }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const l = getLocation(params.city);
  if (!l) return {};
  return buildMetadata({ title: l.metaTitle, description: l.metaDescription, path: `/tutoring/${l.slug}` });
}

/** Our page for each subject: the city's own one where there is one. */
function localLinks(slug: string) {
  return Object.fromEntries(intersectionsForCity(slug).map((x) => [x.book, intersectionPath(x)]));
}

function Courses({ slug, city }: { slug: string; city: string }) {
  const local = localLinks(slug);
  // Grade 9 and 10 science is in the chemistry book, but gets a line of its own here.
  const rows = subjects.flatMap((s) => {
    const courses = s.courses.filter((c) => c.href !== SCIENCE_HREF);
    const row = { name: local[s.key] ? `${s.name} in ${city}` : s.name, href: local[s.key] ?? s.href, courses };
    const science = s.courses.filter((c) => c.href === SCIENCE_HREF);
    return science.length ? [{ name: "Science", href: SCIENCE_HREF, courses: science }, row] : [row];
  });
  return (
    <ul>
      {rows.map((r) => (
        <li key={r.href} className="grid gap-x-8 gap-y-0.5 border-t border-ink-300 py-3.5 first:border-0 first:pt-0 sm:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
          <Link href={r.href} className="link justify-self-start text-lg leading-snug">
            {r.name}
          </Link>
          <span className="text-ink-700">
            {r.courses.flatMap((c) => c.code ?? []).join(", ")}
            {r.courses.some((c) => !c.code) && " and first year"}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Schools({ lists }: { lists: SchoolList[] }) {
  return (
    <div className="grid gap-10 sm:grid-cols-2 sm:gap-12">
      {lists.map((l) => (
        <div key={l.board}>
          <h3 className="text-lg leading-snug">{l.board}</h3>
          <ul className="mt-2 text-ink-700">
            {l.names.map((n) => (
              <li key={n} className="py-[0.2rem]">
                {curly(n)}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Areas({ areas }: { areas: Area[] }) {
  return (
    <ul>
      {areas.map((a) => (
        <li key={a.name} className="border-t border-ink-300 py-6 first:border-0 first:pt-0 last:pb-0">
          <h3 className="h3">{a.name}</h3>
          <p className="mt-1.5 text-ink-700">{renderParagraph(a.text)}</p>
          <p className="mt-2 text-ink-700">
            <strong className="text-ink-800">High schools:</strong> {renderParagraph(a.schools)}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function CityPage({ params }: { params: Params }) {
  const l = getLocation(params.city);
  if (!l) notFound();

  const path = `/tutoring/${l.slug}`;
  const Figure = cityFigures[l.figure];

  return (
    <>
      <JsonLd
        data={graph(
          serviceNode({ name: `Tutoring in ${l.city}`, serviceType: "Tutoring", description: l.metaDescription, path, city: l.city }),
          breadcrumbNode([{ name: `Tutoring in ${l.city}`, path }])
        )}
      />

      <section className="overflow-hidden">
        <div className="wrap grid items-end gap-x-16 gap-y-12 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:pt-14">
          <div className="lg:self-center lg:pb-16">
            <h1 className="h1">Tutoring in {l.city}</h1>
            <p className="lead mt-6 max-w-[35rem] text-ink-600">{renderParagraph(l.intro)}</p>
            <ContactButtons className="mt-9" />
          </div>
          <BookStack links={localLinks(l.slug)} />
        </div>
      </section>

      <section className="section bg-sand">
        <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <h2 className="h2">Courses we tutor</h2>
          <Courses slug={l.slug} city={l.city} />
        </div>
      </section>

      <WorkedQuestion question={l.question} figure={<Figure />} links={[l.related]} />

      <section className="wrap pb-16 sm:pb-20 lg:pb-24">
        <div className="grid gap-x-16 gap-y-8 border-t border-ink-300 pt-16 sm:pt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pt-24">
          <div>
            <h2 className="h2">{l.city} schools</h2>
            <p className="mt-4 max-w-md text-lg text-ink-700">
              We take students from any high school in {l.city}. The schools listed aren&rsquo;t connected with PAL&rsquo;s
              Academy.
            </p>
          </div>
          {l.areas && <Areas areas={l.areas} />}
          {l.schools && <Schools lists={l.schools} />}
        </div>
      </section>

      <CallToAction heading={`Find a tutor in ${l.city}`} />
    </>
  );
}

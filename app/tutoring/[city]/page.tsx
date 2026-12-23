import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookStack from "@/components/books/BookStack";
import CallToAction, { ContactButtons } from "@/components/sections/CallToAction";
import FaqList, { faqSchema } from "@/components/sections/FaqList";
import JsonLd from "@/components/seo/JsonLd";
import { curly, renderParagraph } from "@/components/ui/InlineLinks";
import { subjects } from "@/lib/courses";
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
  return (
    <ul>
      {subjects.map((s) => {
        const codes = s.courses.flatMap((c) => c.code ?? []).join(", ");
        const firstYear = s.courses.some((c) => !c.code);
        return (
          <li key={s.key} className="grid gap-x-8 gap-y-0.5 border-t border-ink-300 py-3.5 first:border-0 first:pt-0 sm:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
            <Link href={local[s.key] ?? s.href} className="link justify-self-start text-lg leading-snug">
              {local[s.key] ? `${s.name} in ${city}` : s.name}
            </Link>
            <span className="text-ink-700">
              {codes}
              {firstYear && " and first year"}
            </span>
          </li>
        );
      })}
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

  return (
    <>
      <JsonLd
        data={graph(
          serviceNode({ name: `Tutoring in ${l.city}`, serviceType: "Tutoring", description: l.metaDescription, path, city: l.city }),
          faqSchema(l.faqs),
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

      <section className="section">
        <div className="wrap">
          <h2 className="h2">{curly(l.notesHeading)}</h2>
          <div className="mt-8 flex flex-col gap-8 md:flex-row md:gap-14">
            {l.notes.map((n) => (
              <div key={n.title} className="max-w-[36rem] md:flex-1">
                <h3 className="h3">{curly(n.title)}</h3>
                <p className="mt-2 text-ink-700">{renderParagraph(n.body)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 className="h2">{l.city} schools</h2>
            <p className="mt-4 max-w-md text-lg text-ink-700">{renderParagraph(l.schoolsIntro)}</p>
            <p className="mt-4 max-w-md text-base text-ink-600">
              This isn&rsquo;t a full list, and PAL&rsquo;s Academy isn&rsquo;t connected with any school or board.
            </p>
          </div>
          {l.areas && <Areas areas={l.areas} />}
          {l.schools && <Schools lists={l.schools} />}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="h2">Questions about tutoring in {l.city}</h2>
          <div className="mt-8">
            <FaqList items={l.faqs} />
          </div>
          <p className="mt-7 text-ink-700">
            We also tutor students in{" "}
            {l.nearby.map((slug, i) => (
              <span key={slug}>
                {i > 0 && (i === l.nearby.length - 1 ? " and " : ", ")}
                <Link href={`/tutoring/${slug}`} className="link">
                  {getLocation(slug)?.city}
                </Link>
              </span>
            ))}
            .
          </p>
        </div>
      </section>

      <CallToAction
        heading={`Find a tutor in ${l.city}`}
        body="Tell us the school, the course and the date of the next test. We’ll arrange a tutor and a weekly time."
      />
    </>
  );
}

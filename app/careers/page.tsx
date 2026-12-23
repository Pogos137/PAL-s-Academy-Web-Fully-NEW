import Image from "next/image";
import { FormPanel } from "@/components/sections/RequestSection";
import TutorApplicationForm from "@/components/sections/TutorApplicationForm";
import JsonLd from "@/components/seo/JsonLd";
import { photos } from "@/lib/photos";
import { breadcrumbNode, graph } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Online Tutoring Jobs in the GTA",
  description:
    "Tutor high school and first-year university students online with PAL's Academy. Math, sciences, French and computer science. Apply here.",
  path: "/careers"
});

const work = [
  "60-minute online lessons, one-on-one or with a group of three or four",
  "The same students at the same time each week",
  "Lessons built on the student’s own course outline and tests",
  "Payment for each lesson you teach"
];

const needs = [
  "A strong mark in the course you want to teach",
  "The patience to explain something a second and third way",
  "A quiet place, good internet and a way to write on screen",
  "A weekly schedule you can keep for a whole term"
];

const line = "border-t border-ink-300 py-3.5 text-lg leading-snug first:border-0 first:pt-0";

export default function CareersPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode([{ name: "Teach with us", path: "/careers" }]))} />

      <section className="wrap grid items-center gap-x-16 gap-y-10 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:pb-24 lg:pt-20">
        <div>
          <h1 className="h1">Teach with us</h1>
          <p className="lead mt-6 max-w-[35rem] text-ink-600">
            We&rsquo;re looking for tutors in math, statistics, chemistry, physics, biology, computer science and French.
            Lessons are online and you set your own hours. University students and graduates are welcome.
          </p>
          <a href="#apply" className="btn btn-primary mt-9 w-full sm:w-auto">
            Apply
          </a>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[3px]">
          <Image
            src={photos.tutorOnCall.src}
            alt={photos.tutorOnCall.alt}
            fill
            priority
            sizes="(min-width: 1024px) 36rem, 100vw"
            className="photo"
          />
        </div>
      </section>

      <section className="section bg-sand">
        <div className="wrap grid gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 className="h2">The work</h2>
            <ul className="mt-7">
              {work.map((i) => (
                <li key={i} className={line}>
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h2">What you need</h2>
            <ul className="mt-7">
              {needs.map((i) => (
                <li key={i} className={line}>
                  {i}
                </li>
              ))}
              <li className={line}>
                <strong>Preferably:</strong> a degree in the subject, or area of the subject, you would like to teach
              </li>
            </ul>
            <p className="mt-5 max-w-[62ch] text-ink-700">
              <strong className="text-ink-800">Still working on your degree?</strong> You can apply. If you&rsquo;re partway
              through a bachelor&rsquo;s, master&rsquo;s or PhD, you can teach a subject you&rsquo;ve already done well in at
              university. For example, a student in life sciences with good grades in their university biology courses can
              teach biology.
            </p>
          </div>
        </div>
      </section>

      <section id="apply" className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <h2 className="h2">Apply</h2>
            <p className="mt-4 max-w-md text-lg text-ink-700">
              If your subjects match what our students need, we&rsquo;ll contact you within 7 business days. The next step is
              a short video interview where you teach us one topic.
            </p>
          </div>
          <FormPanel className="bg-sand">
            <TutorApplicationForm />
          </FormPanel>
        </div>
      </section>
    </>
  );
}

import Image from "next/image";
import { FormPanel } from "@/components/sections/RequestSection";
import TutorApplicationForm from "@/components/sections/TutorApplicationForm";
import JsonLd from "@/components/seo/JsonLd";
import { photos } from "@/lib/photos";
import { breadcrumbNode, graph } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Tutoring Careers in the GTA",
  description:
    "Work with PAL's Academy as an online tutor in math, science, computer science or French. See the requirements and apply.",
  path: "/careers"
});

const work = [
  "60-minute online lessons",
  "One-on-one or groups of three or four",
  "The same students every week",
  "Paid per lesson"
];

const needs = [
  "A strong mark in the course you want to teach",
  "Reliable internet and a way to write on screen",
  "A regular weekly schedule",
  "Preferably, a degree in the subject or a related area"
];

const line = "border-t border-ink-300 py-3.5 text-lg leading-snug first:border-0 first:pt-0";

export default function CareersPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode([{ name: "Careers", path: "/careers" }]))} />

      <section className="wrap grid items-center gap-x-16 gap-y-10 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:pb-24 lg:pt-20">
        <div>
          <h1 className="h1">Teaching at PAL&rsquo;s&nbsp;Academy</h1>
          <p className="lead mt-6 max-w-[35rem] text-ink-600">
            If you would like to work with us, apply below.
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
            <h2 className="h2">Requirements</h2>
            <ul className="mt-7">
              {needs.map((i) => (
                <li key={i} className={line}>
                  {i}
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-[62ch] text-ink-700">
              A degree isn&rsquo;t required if you&rsquo;re still in your bachelor&rsquo;s, master&rsquo;s or PhD and have
              strong university marks in the subject.
            </p>
          </div>
        </div>
      </section>

      <section id="apply" className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <h2 className="h2">Apply</h2>
            <p className="mt-4 max-w-md text-lg text-ink-700">
              If it&rsquo;s a good fit, we&rsquo;ll contact you within 7 business days.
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

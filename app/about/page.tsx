import Image from "next/image";
import { ContactButtons } from "@/components/sections/CallToAction";
import JsonLd from "@/components/seo/JsonLd";
import { photos } from "@/lib/photos";
import { breadcrumbNode, graph } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Our Tutoring Agency",
  description:
    "PAL's Academy is an online tutoring agency for students in Toronto and the GTA, Grade 9 to first-year university. See how it works. (437) 777-4828.",
  path: "/about"
});

const steps = [
  {
    title: "Call or send a request",
    body: "Tell us the grade and the course."
  },
  {
    title: "We arrange a tutor and a time",
    body: "One-on-one or in a small group, at the same time every week."
  },
  {
    title: "Lessons start",
    body: "60 minutes online, on the course the student is taking at school."
  }
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode([{ name: "About", path: "/about" }]))} />

      <section className="wrap grid items-center gap-x-16 gap-y-10 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)] lg:pb-24 lg:pt-20">
        <div>
          <h1 className="h1">About PAL&rsquo;s Academy</h1>
          <p className="lead mt-6 max-w-[36rem] text-ink-600">
            We&rsquo;re an online tutoring agency for students in Toronto and the GTA. We help students raise their grades
            and keep up with their homework.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] lg:aspect-[5/6]">
          <Image
            src={photos.deskFromBehind.src}
            alt={photos.deskFromBehind.alt}
            fill
            priority
            sizes="(min-width: 1024px) 33rem, 100vw"
            className="photo"
          />
        </div>
      </section>

      <section className="section bg-sand">
        <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <h2 className="h2">How it works</h2>
          <div>
            <ol>
              {steps.map((s) => (
                <li key={s.title} className="border-t border-ink-300 py-6 first:border-0 first:pt-0">
                  <h3 className="text-2xl leading-snug">{s.title}</h3>
                  <p className="mt-2 max-w-[56ch] text-lg text-ink-700">{s.body}</p>
                </li>
              ))}
            </ol>
            <ContactButtons className="mt-6" />
          </div>
        </div>
      </section>
    </>
  );
}

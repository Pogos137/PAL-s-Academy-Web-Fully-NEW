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
    body: "Tell us the grade, the course and what is going wrong. If there’s a test coming up, tell us the date."
  },
  {
    title: "We arrange a tutor and a time",
    body: "We’ll suggest one-on-one or a small group, find a tutor for the course and agree on a weekly time."
  },
  {
    title: "Lessons start",
    body: "The student joins from a laptop or tablet. The tutor works from the class outline, notes and returned tests, so lessons match what’s happening at school."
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
            We&rsquo;re an online tutoring agency for students in Toronto and across the GTA. We help students raise their
            grades through weekly lessons, and we help them with their homework.
          </p>
          <p className="mt-5 max-w-[36rem] text-lg text-ink-700">
            Lessons are for students in Grade&nbsp;9 to&nbsp;12 and first&#8209;year university, whether they&rsquo;re
            catching up on a unit they missed or doing well and aiming higher. The tutor teaches the course the student is
            taking now, in the order their own teacher is covering it.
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

import CallToAction from "@/components/sections/CallToAction";
import FaqList, { faqSchema } from "@/components/sections/FaqList";
import JsonLd from "@/components/seo/JsonLd";
import PhoneLink from "@/components/ui/PhoneLink";
import { faqs } from "@/lib/faq-content";
import { breadcrumbNode, graph } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Tutoring FAQ: Homework, Grades and Groups",
  description:
    "Answers about tutoring with PAL's Academy: homework help, subjects and grades, small groups, switching tutors and online lessons. (437) 777-4828.",
  path: "/faq"
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={graph(faqSchema(faqs), breadcrumbNode([{ name: "FAQ", path: "/faq" }]))} />

      <section className="wrap pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
        <h1 className="h1">Frequently asked questions</h1>
        <p className="lead mt-5 text-ink-600">
          If yours isn&rsquo;t here, call <PhoneLink className="link whitespace-nowrap text-ink-800" />.
        </p>
        <div className="mt-10 lg:mt-14">
          <FaqList items={faqs} as="h2" />
        </div>
      </section>

      <CallToAction
        heading="Request a tutor"
        body="Tell us the grade, the course and what is going wrong. We reply within 24 hours."
      />
    </>
  );
}

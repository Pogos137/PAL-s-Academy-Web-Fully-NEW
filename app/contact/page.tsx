import Link from "next/link";
import LeadForm from "@/components/sections/LeadForm";
import { FormPanel } from "@/components/sections/RequestSection";
import JsonLd from "@/components/seo/JsonLd";
import PhoneLink from "@/components/ui/PhoneLink";
import { breadcrumbNode, graph } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { EMAIL, EMAIL_HREF } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Request a Tutor",
  description:
    "Contact PAL's Academy to request a tutor. Tell us the grade, the course and what is going wrong, and we'll reply within 24 hours. (437) 777-4828.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode([{ name: "Request a tutor", path: "/contact" }]))} />

      <section className="bg-sand">
        <div className="wrap grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-20">
          <div>
            <h1 className="h1">Request a tutor</h1>
            <p className="lead mt-5 max-w-md text-ink-700">
              Send the form and we&rsquo;ll call or email you within 24 hours. If you&rsquo;d rather talk now, call us.
            </p>
            <p className="mt-8">
              <PhoneLink plain className="text-3xl font-bold tracking-tightish hover:text-clay-700 sm:text-4xl" />
            </p>
            <p className="mt-2">
              <a href={EMAIL_HREF} className="link break-words">
                {EMAIL}
              </a>
            </p>
            <h2 className="mt-11 text-xl">Useful to have ready</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-700 marker:text-clay-600">
              <li>The course code, such as SCH4U or MCR3U</li>
              <li>The last mark, and which unit it was on</li>
              <li>The date of the next test</li>
              <li>Two or three times in the week that work</li>
            </ul>
          </div>
          <FormPanel>
            <LeadForm source="contact" />
          </FormPanel>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap">
          <p className="text-lg text-ink-700">
            Want to work as a tutor?{" "}
            <Link href="/careers" className="link">
              Apply to teach with us
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}

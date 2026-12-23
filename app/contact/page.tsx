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
    "Request a tutor from PAL's Academy. Online lessons for Grade 9 to first-year university. We reply within 24 hours. Call (437) 777-4828.",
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
            <p className="mt-8">
              <PhoneLink plain className="text-3xl font-bold tracking-tightish hover:text-clay-700 sm:text-4xl" />
            </p>
            <p className="mt-2">
              <a href={EMAIL_HREF} className="link break-words">
                {EMAIL}
              </a>
            </p>
          </div>
          <FormPanel>
            <LeadForm source="contact" />
          </FormPanel>
        </div>
      </section>

    </>
  );
}

import LeadForm from "@/components/sections/LeadForm";
import PhoneLink from "@/components/ui/PhoneLink";
import { EMAIL, EMAIL_HREF } from "@/lib/site";
import { cn } from "@/lib/utils";

/** The request form with the phone number and email beside it, for the end of a page. */
export default function RequestSection({ source }: { source: string }) {
  return (
    <section className="section bg-sand">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2 className="h2">Request a tutor</h2>
          <p className="mt-4 max-w-md text-lg text-ink-700">
            Tell us the grade, the course and what is going wrong. We will call or email you back to arrange a tutor and a
            weekly time.
          </p>
          <p className="mt-8">
            <PhoneLink className="text-3xl font-bold tracking-tightish hover:text-clay-700" />
          </p>
          <p className="mt-2">
            <a href={EMAIL_HREF} className="link break-words">
              {EMAIL}
            </a>
          </p>
        </div>
        <FormPanel>
          <LeadForm source={source} />
        </FormPanel>
      </div>
    </section>
  );
}

/** The sheet a form sits on, with a bookmark over its top edge. */
export function FormPanel({ children, className = "bg-paper" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative self-start rounded-[3px] p-5 pt-12 sm:p-9 sm:pt-12", className)}>
      <span aria-hidden="true" className="ribbon absolute right-7 top-0 h-9 w-5 bg-clay-600 sm:right-10 sm:h-11 sm:w-6" />
      {children}
    </div>
  );
}

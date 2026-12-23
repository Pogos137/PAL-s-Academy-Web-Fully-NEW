import Link from "next/link";
import { renderParagraph } from "@/components/ui/InlineLinks";
import PhoneLink from "@/components/ui/PhoneLink";
import { REQUEST_HREF, REQUEST_LABEL } from "@/lib/site";
import { cn } from "@/lib/utils";

/** The two ways to get in touch. Used in page headers and at the end of a page. */
export function ContactButtons({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:flex-wrap", className)}>
      <Link href={REQUEST_HREF} className="btn btn-primary">
        {REQUEST_LABEL}
      </Link>
      <PhoneLink call className="btn btn-outline" />
    </div>
  );
}

/** Closes subject and city pages. */
export default function CallToAction({ heading, body }: { heading: string; body: string }) {
  return (
    <section className="bg-sand">
      <div className="wrap flex flex-col gap-8 py-14 lg:flex-row lg:items-center lg:justify-between lg:py-20">
        <div className="max-w-xl">
          <h2 className="h2">{renderParagraph(heading)}</h2>
          <p className="mt-3 text-lg text-ink-700">{renderParagraph(body)}</p>
        </div>
        <ContactButtons className="shrink-0" />
      </div>
    </section>
  );
}

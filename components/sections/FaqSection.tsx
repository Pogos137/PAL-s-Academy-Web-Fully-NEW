import Link from "next/link";
import FaqList, { type QA } from "@/components/sections/FaqList";
import { cn } from "@/lib/utils";

/**
 * Questions with a short list of links beside them. On phones the links come
 * after the questions; on wide screens they sit under the heading.
 */
export default function FaqSection({
  heading,
  items,
  linksHeading,
  links,
  className
}: {
  heading: string;
  items: QA[];
  linksHeading: string;
  links: { href: string; label: string }[];
  className?: string;
}) {
  return (
    <section className={cn("section", className)}>
      <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:grid-rows-[auto_1fr]">
        <h2 className="h2">{heading}</h2>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <FaqList items={items} />
        </div>
        <div className="lg:col-start-1 lg:row-start-2">
          <h3 className="text-lg">{linksHeading}</h3>
          <ul className="mt-2">
            {links.map((l) => (
              <li key={l.href} className="py-1.5">
                <Link href={l.href} className="link">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

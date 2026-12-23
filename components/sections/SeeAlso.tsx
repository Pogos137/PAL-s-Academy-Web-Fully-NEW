import Link from "next/link";
import { cn } from "@/lib/utils";

/** Links to neighbouring pages, in one row at the end of a section. */
export default function SeeAlso({ links, className }: { links: { href: string; label: string }[]; className?: string }) {
  if (!links.length) return null;
  return (
    <nav aria-labelledby="see-also" className={cn("flex flex-col gap-x-7 gap-y-1 md:flex-row md:items-baseline", className)}>
      <h2 id="see-also" className="shrink-0 text-lg">
        See also
      </h2>
      <ul className="flex flex-wrap gap-x-7 gap-y-1">
        {links.map((l) => (
          <li key={l.href} className="py-1">
            <Link href={l.href} className="link">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

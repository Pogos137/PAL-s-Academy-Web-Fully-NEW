import type { Metadata } from "next";
import Link from "next/link";
import { ContactButtons } from "@/components/sections/CallToAction";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

const links = [
  { href: "/subjects", label: "Subjects and courses" },
  { href: "/about", label: "About PAL’s Academy" },
  { href: "/faq", label: "Frequently asked questions" }
];

export default function NotFound() {
  return (
    <section className="wrap py-16 sm:py-24">
      <h1 className="h1">We can&rsquo;t find that page</h1>
      <p className="lead mt-5 max-w-xl text-ink-600">The address may be wrong, or the page may have moved. Try one of these.</p>
      <ul className="mt-6">
        {links.map((l) => (
          <li key={l.href} className="py-1.5 text-lg">
            <Link href={l.href} className="link">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <ContactButtons className="mt-9" />
    </section>
  );
}

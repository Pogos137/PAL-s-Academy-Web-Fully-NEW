"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import PhoneLink from "@/components/ui/PhoneLink";
import Wordmark from "@/components/ui/Wordmark";
import { PORTAL_ENABLED } from "@/lib/feature-flags";
import { PHONE_DISPLAY, REQUEST_HREF, REQUEST_LABEL } from "@/lib/site";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/subjects", label: "Subjects" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/careers", label: "Careers" },
  ...(PORTAL_ENABLED ? [{ href: "/auth/login", label: "Student login" }] : [])
];

export default function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-200 bg-paper">
      <div className="wrap flex h-16 items-center gap-4 lg:h-20 lg:gap-12">
        <Link href="/" className="shrink-0 py-2">
          <Wordmark className="h-[1.55rem] min-[380px]:h-[1.7rem] lg:h-8" />
        </Link>

        <nav aria-label="Main" className="hidden h-full items-stretch gap-8 lg:flex">
          {nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="group relative flex items-center overflow-hidden font-bold"
              >
                {/* A bookmark marks the page you are on. It shows its tip on the others when you point at them. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "ribbon absolute left-1/2 top-0 h-[1.35rem] w-[0.85rem] -translate-x-1/2 bg-clay-600 transition-transform duration-200",
                    active ? "translate-y-0" : "-translate-y-full group-hover:-translate-y-[38%]"
                  )}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1 sm:gap-3 lg:gap-7">
          <PhoneLink className="inline-flex min-h-[2.75rem] items-center gap-2 px-2 font-bold hover:text-clay-700 lg:px-0">
            <Phone className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
            <span className="sr-only min-[375px]:not-sr-only sm:sr-only">Call</span>
            <span className="hidden whitespace-nowrap sm:inline">{PHONE_DISPLAY}</span>
          </PhoneLink>
          <Link href={REQUEST_HREF} className="btn btn-primary btn-sm hidden whitespace-nowrap md:inline-flex">
            {REQUEST_LABEL}
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="-mr-2.5 inline-flex h-11 w-11 items-center justify-center lg:hidden"
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="border-t border-ink-200 lg:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col pb-6 pt-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className="border-b border-ink-200 py-3.5 text-xl font-bold aria-[current]:text-clay-700"
            >
              {item.label}
            </Link>
          ))}
          <Link href={REQUEST_HREF} className="btn btn-primary mt-6 w-full">
            {REQUEST_LABEL}
          </Link>
        </nav>
      </div>
    </header>
  );
}

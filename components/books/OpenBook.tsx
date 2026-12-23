import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Two pages of an open book, with a bookmark lying in the fold. On a phone the pages stack. */
export default function OpenBook({ left, right, className }: { left: ReactNode; right: ReactNode; className?: string }) {
  return (
    <div className={cn("open-book", className)}>
      <div className="page page-left">{left}</div>
      <div className="page page-right">{right}</div>
      <span aria-hidden="true" className="open-book-ribbon" />
    </div>
  );
}

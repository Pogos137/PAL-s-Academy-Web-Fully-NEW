"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Takes a form's place once it has been sent. The message is much shorter than the
 * form, so the page shrinks and the visitor would be left looking at the footer.
 * Scrolling and moving focus here shows them, and tells screen readers, that it worked.
 */
export default function FormSent({ title, children }: { title: string; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <div ref={ref} role="status" tabIndex={-1} className="focus:outline-none">
      <h3 className="text-2xl sm:text-3xl">{title}</h3>
      {children && <p className="mt-3 text-lg text-ink-700">{children}</p>}
    </div>
  );
}

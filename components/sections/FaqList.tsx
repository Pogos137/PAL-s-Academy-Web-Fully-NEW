import { curly, renderParagraph } from "@/components/ui/InlineLinks";

export type QA = { q: string; a: string };

/**
 * Questions and answers, all open: there are few enough on any page that hiding
 * them behind a click would only slow people down. Questions are h3s under a
 * section heading, or h2s when the list sits right under the h1.
 */
export default function FaqList({ items, as: Heading = "h3" }: { items: QA[]; as?: "h2" | "h3" }) {
  return (
    <div className="border-t border-ink-300">
      {items.map((f) => (
        <div key={f.q} className="grid gap-x-10 gap-y-2 border-b border-ink-300 py-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:py-7">
          <Heading className="text-lg leading-snug [text-wrap:pretty] sm:text-xl sm:leading-snug">{curly(f.q)}</Heading>
          <p className="max-w-[62ch] text-ink-700">{renderParagraph(f.a)}</p>
        </div>
      ))}
    </div>
  );
}

/** FAQPage structured data built from the same array the visitor sees. */
export function faqSchema(items: QA[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: plain(f.a) }
    }))
  };
}

// Structured data wants plain text, so drop link and equation markup.
function plain(s: string) {
  return s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/`([^`]+)`/g, (_, m: string) => m.replace(/[*{}^_]|@[fr]/g, ""));
}

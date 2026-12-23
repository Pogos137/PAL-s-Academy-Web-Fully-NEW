import { WORDMARK } from "@/lib/brand";
import { cn } from "@/lib/utils";

/** The PAL's Academy name as drawn letters. The letters take the text colour. */
export default function Wordmark({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <svg viewBox={WORDMARK.viewBox} className={cn("block w-auto", className)} role="img" aria-label="PAL’s Academy">
      <path d={WORDMARK.letters} fill="currentColor" />
      <path d={WORDMARK.ribbon} className={onDark ? "fill-clay-400" : "fill-clay-600"} />
    </svg>
  );
}

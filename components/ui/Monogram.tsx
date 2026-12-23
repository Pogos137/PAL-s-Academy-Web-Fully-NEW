import { LETTER_P } from "@/lib/brand";
import { cn } from "@/lib/utils";

type Tone = "clay" | "light" | "gold" | "ink" | "ivory";

/**
 * The small mark: a bookmark with a P on it, as in the browser tab. `gold`, `ink`
 * and `ivory` are names the portal still uses.
 */
export default function Monogram({ className, tone = "clay" }: { className?: string; tone?: Tone }) {
  const onDark = tone === "light" || tone === "gold" || tone === "ivory";
  return (
    <svg viewBox="0 0 64 64" className={cn("h-9 w-9", className)} aria-hidden="true">
      <path d="M7 0H57V64L32 53L7 64Z" fill={onDark ? "#F7F4ED" : "#A3452B"} />
      <path d={LETTER_P} transform="translate(16.6 6.6) scale(.56)" fill={onDark ? "#A3452B" : "#F7F4ED"} />
    </svg>
  );
}

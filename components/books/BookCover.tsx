import { cloth } from "@/components/books/cloth";
import { coverArt, type CoverDesign } from "@/components/books/CoverArt";
import type { SubjectKey } from "@/lib/courses";
import { cn } from "@/lib/utils";

/**
 * The front cover of a subject's book, the same one that is in the pile on the
 * homepage. It is decoration: the page's heading already says everything on it.
 */
export default function BookCover({
  book,
  art = book,
  title,
  line,
  ribbon = false,
  className
}: {
  book: SubjectKey;
  /** The drawing on the cover, when it isn't the subject's usual one. */
  art?: CoverDesign;
  title?: string;
  /** A smaller second line under the title. */
  line?: string;
  ribbon?: boolean;
  className?: string;
}) {
  const Art = coverArt[art];
  return (
    <div aria-hidden="true" className={cn("cover", cloth[book], className)}>
      {title && (
        <div className="cover-label">
          <span className="cover-title">{title}</span>
          {line && <span className="cover-line">{line}</span>}
        </div>
      )}
      <svg viewBox="0 0 240 220" className={cn("cover-art", !title && "cover-art-only")} fontFamily="var(--font-sans)">
        <Art />
      </svg>
      {ribbon && <span className="cover-ribbon" />}
    </div>
  );
}

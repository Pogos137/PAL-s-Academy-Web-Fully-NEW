import { cloth } from "@/components/books/cloth";
import { coverArt } from "@/components/books/CoverArt";
import type { SubjectKey } from "@/lib/courses";
import { cn } from "@/lib/utils";

/**
 * The front cover of a subject's book, the same one that is in the pile on the
 * homepage. It is decoration: the page's heading already says everything on it.
 */
export default function BookCover({
  book,
  title,
  line,
  ribbon = false,
  className
}: {
  book: SubjectKey;
  title?: string;
  /** A smaller second line under the title. */
  line?: string;
  ribbon?: boolean;
  className?: string;
}) {
  const Art = coverArt[book];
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

import BookPile from "@/components/books/BookPile";
import { subjects, type SubjectKey } from "@/lib/courses";

/** Our subjects as a pile of textbooks. Every spine is a link. */
export default function BookStack({
  links = {},
  className
}: {
  /** Where a book should go, if not to its subject page. */
  links?: Partial<Record<SubjectKey, string>>;
  className?: string;
}) {
  return (
    <BookPile
      books={subjects.map(({ key, name, href }) => ({ key, name, href: links[key] ?? href }))}
      className={className}
    />
  );
}

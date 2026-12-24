import type { ReactNode } from "react";
import BookCover from "@/components/books/BookCover";
import type { CoverDesign } from "@/components/books/CoverArt";
import { ContactButtons } from "@/components/sections/CallToAction";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import type { SubjectKey } from "@/lib/courses";

/**
 * The top of a subject page: the heading beside the front of that subject's book.
 * The book stands on the bottom edge of the section and its bookmark hangs over it.
 * On a phone only the top half of the cover shows.
 */
export default function BookHeader({
  trail,
  heading,
  intro,
  book,
  art,
  title,
  line
}: {
  trail: { name: string; path: string }[];
  heading: ReactNode;
  intro: ReactNode;
  book: SubjectKey;
  art?: CoverDesign;
  title: string;
  line?: string;
}) {
  return (
    <section className="relative z-10">
      <div className="wrap grid items-end gap-x-16 gap-y-10 pt-6 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_20.5rem] lg:pt-12 xl:gap-x-24">
        <div className="lg:self-center lg:pb-16">
          <Breadcrumbs trail={trail} />
          <h1 className="h1-long mt-4 lg:mt-5">{heading}</h1>
          <p className="lead mt-5 max-w-[38rem] text-ink-600">{intro}</p>
          <ContactButtons className="mt-8" />
        </div>
        <div className="h-[13.5rem] overflow-hidden pr-4 pt-4 lg:h-auto lg:overflow-visible lg:p-0">
          <BookCover book={book} art={art} title={title} line={line} ribbon className="mx-auto w-[16rem] lg:w-full" />
        </div>
      </div>
    </section>
  );
}

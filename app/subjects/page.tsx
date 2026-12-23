import Link from "next/link";
import BookCover from "@/components/books/BookCover";
import CourseList from "@/components/books/CourseList";
import JsonLd from "@/components/seo/JsonLd";
import { subjects } from "@/lib/courses";
import { breadcrumbNode, graph } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Subjects and Courses, Grade 9 to First Year",
  description:
    "Every course we tutor by Ontario course code: math, chemistry, physics, biology, French and computer science, Grade 9 to university.",
  path: "/subjects"
});

export default function SubjectsPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode([{ name: "Subjects", path: "/subjects" }]))} />

      <section>
        <div className="wrap pb-4 pt-12 sm:pt-16 lg:pt-20">
          <h1 className="h1">Subjects and courses</h1>
          <p className="lead mt-5 max-w-[38rem] text-ink-600">
            Every course we tutor, from Grade&nbsp;9 to first&#8209;year university.
          </p>
        </div>
      </section>

      <div className="wrap pb-16 sm:pb-20 lg:pb-24">
        {subjects.map((s) => (
          <section
            key={s.key}
            className="grid gap-x-16 gap-y-7 border-b border-ink-300 py-12 last:border-0 last:pb-0 lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)] lg:py-14"
          >
            <div className="flex items-center gap-7 self-start sm:gap-9">
              <Link href={s.href} tabIndex={-1} aria-hidden="true" className="shrink-0 pt-2">
                <BookCover book={s.key} className="cover-small w-[5.2rem] sm:w-[8rem]" />
              </Link>
              <h2 className="text-[clamp(2rem,1.3rem+2.4vw,3.1rem)] leading-[1.02] tracking-tightish">
                <Link href={s.href} className="decoration-clay-600 decoration-[3px] underline-offset-[6px] hover:underline">
                  {s.name}
                </Link>
              </h2>
            </div>
            <CourseList courses={s.courses} className="lg:-mt-1" />
          </section>
        ))}
      </div>
    </>
  );
}

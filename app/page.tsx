import type { Metadata } from "next";
import Link from "next/link";
import BookStack from "@/components/books/BookStack";
import CourseList from "@/components/books/CourseList";
import OpenBook from "@/components/books/OpenBook";
import { ContactButtons } from "@/components/sections/CallToAction";
import RequestSection from "@/components/sections/RequestSection";
import { grade12 } from "@/lib/courses";

export const metadata: Metadata = {
  alternates: { canonical: "/" }
};

export default function HomePage() {
  return (
    <>
      <section className="overflow-hidden">
        <div className="wrap grid items-end gap-x-14 gap-y-12 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] lg:pt-14">
          <div className="lg:self-center lg:pb-16">
            <h1 className="h1 lg:text-[clamp(3.1rem,1.2rem+3.2vw,4.1rem)]">
              High school and university tutoring for Toronto&nbsp;students
            </h1>
            <p className="lead mt-6 max-w-[33rem] text-ink-600">
              Weekly online lessons for Grade&nbsp;9 to&nbsp;12 and first&#8209;year university,{" "}
              <span className="whitespace-nowrap">one-on-one</span> or in a small group.
            </p>
            <ContactButtons className="mt-9" />
          </div>
          <BookStack />
        </div>
      </section>

      <section className="section bg-sand">
        <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 className="h2">Grade 12 courses</h2>
            <p className="mt-4 text-lg">
              <Link href="/subjects" className="link">
                See all courses
              </Link>
            </p>
          </div>
          <CourseList courses={grade12} showGrade={false} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="max-w-2xl">
            <h2 className="h2">One-on-one or a small group</h2>
            <p className="mt-4 text-lg text-ink-700">
              60 minutes, live and online, with the same tutor every week.
            </p>
          </div>
          <OpenBook
            className="mt-10 md:mb-10"
            left={
              <>
                <h3 className="text-2xl sm:text-3xl">One-on-one</h3>
                <p className="mt-4 text-lg text-ink-700">
                  One student and one tutor, for homework, tests and catching up.
                </p>
              </>
            }
            right={
              <>
                <h3 className="text-2xl sm:text-3xl">PAL&rsquo;s Circle</h3>
                <p className="mt-4 text-lg text-ink-700">
                  Three or four students in the same grade and subject, with one tutor.
                </p>
              </>
            }
          />
        </div>
      </section>

      <RequestSection source="homepage" />
    </>
  );
}

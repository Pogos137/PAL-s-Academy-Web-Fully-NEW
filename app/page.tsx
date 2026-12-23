import type { Metadata } from "next";
import Link from "next/link";
import BookStack from "@/components/books/BookStack";
import CourseList from "@/components/books/CourseList";
import OpenBook from "@/components/books/OpenBook";
import { ContactButtons } from "@/components/sections/CallToAction";
import FaqList from "@/components/sections/FaqList";
import RequestSection from "@/components/sections/RequestSection";
import PhoneLink from "@/components/ui/PhoneLink";
import { grade12 } from "@/lib/courses";
import { homepageFaqs } from "@/lib/faq-content";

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
              <span className="whitespace-nowrap">one-on-one</span> or in a small group. We help students across the GTA
              raise their grades, keep up with homework and get ready for tests.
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
            <p className="mt-4 max-w-md text-lg text-ink-700">
              We tutor the Ontario curriculum by course code. Grades 9 to 11 and first-year university are on the{" "}
              <Link href="/subjects" className="link">
                full list of courses
              </Link>
              .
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
              Lessons are 60 minutes, live and online. The student keeps the same tutor and the same time every week.
            </p>
          </div>
          <OpenBook
            className="mt-10 md:mb-10"
            left={
              <>
                <h3 className="text-2xl sm:text-3xl">One-on-one</h3>
                <p className="mt-4 text-lg text-ink-700">
                  One student and one tutor. The hour goes to whatever the student needs that week: a unit they missed,
                  tonight&rsquo;s homework or Friday&rsquo;s test.
                </p>
                <p className="mt-4 text-lg text-ink-700">
                  Best for catching up, or for moving faster than the class. You can add lessons before exams.
                </p>
              </>
            }
            right={
              <>
                <h3 className="text-2xl sm:text-3xl">PAL&rsquo;s Circle</h3>
                <p className="mt-4 text-lg text-ink-700">
                  Three or four students in the same grade and the same subject, with one tutor. They work through the
                  course together and hear each other&rsquo;s questions.
                </p>
                <p className="mt-4 text-lg text-ink-700">
                  Best for students who are keeping up and want steady practice.
                </p>
              </>
            }
          />
        </div>
      </section>

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <div className="wrap">
          <h2 className="h2">Common questions</h2>
          <div className="mt-8">
            <FaqList items={homepageFaqs} />
          </div>
          <p className="mt-7 text-lg text-ink-700">
            There are more answers on the{" "}
            <Link href="/faq" className="link">
              FAQ page
            </Link>
            , or call <PhoneLink className="link whitespace-nowrap" />.
          </p>
        </div>
      </section>

      <RequestSection source="homepage" />
    </>
  );
}

import Link from "next/link";
import type { Course } from "@/lib/courses";

/**
 * Courses set like a contents page: grade, name, a row of dots, and the course code.
 * Leave the grade out when the heading above already says it.
 */
export default function CourseList({
  courses,
  showGrade = true,
  className
}: {
  courses: Course[];
  showGrade?: boolean;
  className?: string;
}) {
  return (
    <ul className={className}>
      {courses.map((c) => (
        <li key={`${c.grade} ${c.code ?? c.name}`}>
          <Link href={c.href} className="group flex items-end gap-2 py-[0.55rem] min-[360px]:gap-2.5 text-lg leading-snug hover:text-clay-700 sm:gap-3 sm:text-[1.1875rem]">
            {showGrade && (
              <span className="w-[4.35rem] shrink-0 whitespace-nowrap text-base leading-[1.5] text-ink-600 group-hover:text-clay-700 min-[360px]:w-[4.9rem] sm:w-24">
                {c.grade}
              </span>
            )}
            <span className="min-w-0 font-bold">{c.name}</span>
            <span aria-hidden="true" className="leader mb-[0.34em] flex-1 text-ink-400 group-hover:text-clay-600" />
            {/* A fixed width, so the dots end at the same place on every line. */}
            <span className="w-[4.8rem] shrink-0 text-right font-bold">
              {c.code ?? <span className="text-base font-normal leading-[1.5] text-ink-600 group-hover:text-clay-700">University</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

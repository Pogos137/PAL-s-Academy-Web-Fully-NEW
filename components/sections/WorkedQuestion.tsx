import type { ReactNode } from "react";
import OpenBook from "@/components/books/OpenBook";
import SeeAlso from "@/components/sections/SeeAlso";
import { renderParagraph } from "@/components/ui/InlineLinks";
import Tex from "@/components/ui/Tex";
import type { WorkedQuestion as Question } from "@/lib/worked-questions";
import { cn } from "@/lib/utils";

/** One solved question on the two pages of a textbook: question on the left, working on the right. */
export default function WorkedQuestion({
  question,
  figure,
  links
}: {
  question: Question;
  figure?: ReactNode;
  links: { href: string; label: string }[];
}) {
  const hasMath = question.steps.some((s) => s.math);
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="h2">Worked example: {renderParagraph(question.topic.replace(/^(an?|the) /, "$1\u00a0"))}</h2>
        <OpenBook
          className="mt-9 md:mb-10"
          left={
            <div className="flex h-full flex-col">
              <h3 className="text-xl">Question</h3>
              <p className="mt-3 text-lg leading-relaxed sm:text-xl sm:leading-relaxed">{renderParagraph(question.question)}</p>
              {figure && <div className="mt-8">{figure}</div>}
              <p className="mt-8 border-t border-ink-300 pt-4 text-base text-ink-600 md:mt-auto">
                <strong className="text-ink-800">Common mistake.</strong> {renderParagraph(question.watch)}
              </p>
            </div>
          }
          right={
            <>
              <h3 className="text-xl">Solution</h3>
              <ol className={cn("mt-4 space-y-5", !hasMath && "list-decimal space-y-4 pl-6 marker:font-bold")}>
                {question.steps.map((s) => (
                  <li key={s.text} className={cn(!hasMath && "pl-1.5")}>
                    {s.math && (
                      <div className="scrollbar-hide overflow-x-auto py-1 text-[1.35rem] leading-snug max-[389px]:text-[1.25rem] max-[359px]:text-[1.1rem]">
                        <Tex wrap>{s.math}</Tex>
                      </div>
                    )}
                    <p className={cn(hasMath && "mt-0.5 text-base", "text-ink-600")}>{renderParagraph(s.text)}</p>
                  </li>
                ))}
              </ol>
              {/* Underlined twice, the way a final answer is on paper. */}
              <p className="mt-7 text-xl font-bold leading-[1.7]">
                <span className="underline decoration-clay-600 decoration-double decoration-2 underline-offset-[5px]">
                  {renderParagraph(question.answer)}
                </span>
              </p>
            </>
          }
        />
        <SeeAlso links={links} className="mt-12 md:mt-16" />
      </div>
    </section>
  );
}

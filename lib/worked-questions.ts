/**
 * One solved question. Text may use the inline markup from
 * components/ui/InlineLinks.tsx, and `math` lines use components/ui/Tex.tsx.
 */
export type WorkedQuestion = {
  /** Course code or level, e.g. "SCH4U". */
  course: string;
  /** What the question is about, e.g. "Weak acids". */
  topic: string;
  question: string;
  steps: { math?: string; text: string }[];
  answer: string;
  /** Where students usually lose the marks on this kind of question. */
  watch: string;
};

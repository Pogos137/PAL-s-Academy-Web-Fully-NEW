import type { SubjectKey } from "@/lib/courses";

/** Each subject's binding. The names are written out in full so Tailwind keeps their styles. */
export const cloth: Record<SubjectKey, string> = {
  math: "cloth-math",
  chemistry: "cloth-chemistry",
  physics: "cloth-physics",
  biology: "cloth-biology",
  statistics: "cloth-statistics",
  cs: "cloth-cs",
  french: "cloth-french"
};

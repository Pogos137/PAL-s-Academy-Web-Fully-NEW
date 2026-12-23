"use client";

import { useState, type CSSProperties, type PointerEvent } from "react";
import Link from "next/link";
import { cloth } from "@/components/books/cloth";
import type { SubjectKey } from "@/lib/courses";
import { cn } from "@/lib/utils";

/** How each book sits in the pile: width and offset in percent, and thickness against the others. */
const pile: Record<SubjectKey, { w: number; x: number; h: number }> = {
  math: { w: 76, x: 9, h: 1.02 },
  chemistry: { w: 88, x: 3, h: 1.16 },
  physics: { w: 80, x: 11, h: 0.94 },
  biology: { w: 92, x: 1, h: 1.06 },
  statistics: { w: 79, x: 7, h: 0.86 },
  cs: { w: 91, x: 6, h: 1.08 },
  french: { w: 97, x: 1, h: 1.18 }
};

/** The book the bookmark is in. Kept out here so it is still in place when you come back to the page. */
let marked: SubjectKey = "physics";

/** The pile itself. Pointing at a book pulls it out and moves the bookmark to it, and the bookmark stays there. */
export default function BookPile({
  books,
  className
}: {
  books: { key: SubjectKey; name: string; href: string }[];
  className?: string;
}) {
  const [current, setCurrent] = useState(marked);
  const mark = (key: SubjectKey) => {
    marked = key;
    setCurrent(key);
  };

  return (
    <ul aria-label="Subjects we tutor" className={cn("book-stack", className)}>
      {books.map(({ key, name, href }, i) => {
        const p = pile[key];
        // Entering covers scrolling under a still pointer. Moving covers a pointer that was already here on load.
        const point = (e: PointerEvent) => {
          if (e.pointerType !== "touch") mark(key);
        };
        return (
          <li
            key={key}
            style={{ "--w": `${p.w}%`, "--x": `${p.x}%`, "--h": p.h, "--i": books.length - 1 - i } as CSSProperties}
          >
            <Link
              href={href}
              className={cn("book", cloth[key], key === current && "book-marked")}
              onPointerEnter={point}
              onPointerMove={point}
              onFocus={() => mark(key)}
            >
              <span className="book-title">{name}</span>
              <span aria-hidden="true" className="book-ribbon" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

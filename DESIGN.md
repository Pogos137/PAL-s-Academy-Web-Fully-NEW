---
name: PAL's Academy
description: Textbooks and a bookmark. Warm paper, charcoal ink, one clay accent, and a typeface of our own.
colors:
  paper: "#F7F4ED"
  sand: "#ECE5D6"
  ivory: "#FFFDF9"
  ink-300: "#B5A98F"
  ink-500: "#6B6253"
  ink-600: "#575043"
  ink-700: "#3D3A31"
  ink-800: "#262620"
  clay-300: "#E0A78E"
  clay-400: "#D07A58"
  clay-600: "#A3452B"
  clay-700: "#84351E"
  cloth-math: "#262620"
  cloth-chemistry: "#B9A886"
  cloth-physics: "#55503F"
  cloth-biology: "#DCCFB3"
  cloth-statistics: "#3A382F"
  cloth-cs: "#8F8064"
  cloth-french: "#CBBB99"
typography:
  display:
    fontFamily: "PALs Academy Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 1.45rem + 3.7vw, 4.4rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.014em"
  headline:
    fontFamily: "PALs Academy Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 1.4rem + 1.6vw, 2.65rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.012em"
  title:
    fontFamily: "PALs Academy Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.375
    letterSpacing: "-0.008em"
  body:
    fontFamily: "PALs Academy Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  math:
    fontFamily: "STIX Two Text, Cambria, Times New Roman, serif"
    fontSize: "1.35rem"
    fontWeight: 400
    lineHeight: 1.375
    letterSpacing: "normal"
rounded:
  sm: "2px"
  md: "3px"
spacing:
  gutter: "1.25rem"
  gutter-wide: "2rem"
  section: "4rem"
  section-wide: "6rem"
components:
  button-primary:
    backgroundColor: "{colors.clay-600}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "10px 24px"
  button-primary-hover:
    backgroundColor: "{colors.clay-700}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink-800}"
    rounded: "{rounded.md}"
    padding: "10px 24px"
  field:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink-800}"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
---

# Design System: PAL's Academy

Written December 2026.

## 1. Overview

The site is built from textbooks. Subjects are a pile of books, each subject page opens with the cover of
its book, a solved question fills two pages of an open one, and courses are listed the way a contents page
lists chapters. The bookmark is the brand's own mark: it is the apostrophe in the logo, the browser icon,
the marker over the current menu item and the ribbon in every book.

The page never explains the idea. No copy mentions books, chapters or bookmarks.

- Paper and sand sections take turns, with a charcoal footer.
- One accent, used sparingly.
- One typeface, which belongs to PAL's Academy.
- Things are books, or they are plain text with thin rules between the rows. There are no cards.

## 2. Colors

- **Paper** is the page. **Sand** is the alternate section and the form page. **Ivory** is a book page or a field.
- **Ink** is a warm charcoal. Text is `ink-800`, supporting text `ink-600` or `ink-700`. `ink-500` is the lightest
  allowed for text on paper or sand. On charcoal use `ink-300` or lighter.
- **Clay** (`clay-600`) is for things to look at or press: the request button, bookmarks, the underline on a
  link, the line under a final answer, and the one part of a diagram that matters. Never a background.
  On charcoal use `clay-300` or `clay-400`.
- **Cloth** colours are the seven bindings, in `components/books/cloth.ts` and `app/globals.css`. A subject keeps
  its binding wherever its book appears. They are never used as labels or tags.

## 3. Typography

**PALs Academy Sans** (Regular and Bold, in `fonts/`) for everything. It is a reshaped open-licence face with
flared stems and chiselled ends, and the logo is drawn from it. `fonts/OFL.txt` has to stay beside the files.
**STIX Two Text** is for equations only, through `components/ui/Tex.tsx`.

- One h1 per page, in sentence case, saying what the page is ("Tutoring in Toronto").
- Headings balance across lines. Paragraphs stay under about 70 characters.
- `renderParagraph()` and `curly()` in `components/ui/InlineLinks.tsx` keep "one-on-one", "Grade 9 to 12" and units
  from splitting across lines, turn straight apostrophes into curly ones, and set H₂O with real subscripts.
- No small capitals above headings and no numbered section labels.

## 4. Elevation

Flat. The only depth is on things that are objects: the edges of a book's pages and the fold of an open one.
No glass, glows, gradient text or floating shadows. Corners are 2 to 3 pixels.

## 5. Components

- **BookStack** (`components/books/`): the pile of subjects on the homepage and the city pages. Every spine is a
  link. Pointing at one pulls it out and moves the bookmark to it, and the bookmark stays there. It hangs down
  the spine of its own book and never reaches the next one.
- **BookCover, CoverArt:** a subject's book, with one drawing from that subject on the front: a thrown ball, an
  aspirin molecule, waves through two slits, a sunflower's spiral, coin tosses, a search tree, quotation marks.
- **BookHeader:** the top of a subject page. The cover stands on the edge of the next section and its ribbon hangs over.
- **OpenBook, WorkedQuestion:** a real question on the left page with its diagram and the usual mistake, and the
  solution line by line on the right. One short note under each line. The answer is underlined twice.
- **SeeAlso:** one row of links under a worked question. Leave out anything the page already links to.
- **CourseList:** grade, course, a row of dots, course code. Driven by `lib/courses.ts`.
- **Figures** (`components/figures/`): drawn in code. Every number in them must be right.
- **FaqList:** questions and answers side by side, always open. Only on the FAQ page.
- **ContactButtons, PhoneLink:** "Request a tutor" beside the phone number. A phone dials. A computer goes to the
  contact page, because most computers do nothing with a phone link.
- **Forms:** labels above fields, chips for multiple choice (`Choices`), and `FormSent` afterwards. A failed send
  always shows the phone number and an email link.
- **Photos:** stock, listed in `lib/photos.ts`, with the colour taken down by `.photo`. They are models, so never
  caption them as our students or tutors.

The student portal and admin console are switched off (`PORTAL_ENABLED` in `lib/feature-flags.ts`). They still use
old class names such as `btn-gold` and `card-luxe`, which now point at this palette. Don't use those names in new code.

## 6. Do's and Don'ts

**Do**
- Put real content where decoration would go: a course code, a solved question, a school name.
- Let the layout do the explaining. Leave out labels and captions that repeat it.
- Check every page at 320, 390, 768 and 1440 pixels wide.
- Keep contrast at 4.5:1 or better, focus visible, and `prefers-reduced-motion` respected.
- Write plainly, in Canadian spelling: what we do, for whom, and what to do next.
- Say it once, in one or two short sentences. Then stop.

**Don't**
- Don't use em dashes, slogans, jokes or "not X but Y" lines.
- Don't explain how we teach or why it works. List the course, the units and the next step.
- Don't publish prices, results, ratings, student numbers or guarantees.
- Don't write about admissions, prerequisites, course choice or other outside facts.
- Don't show "last updated" dates.
- Don't use coloured tags, gradients, coloured side stripes, icon-and-heading card grids or fold-out FAQs.

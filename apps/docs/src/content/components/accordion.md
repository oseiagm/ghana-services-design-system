---
title: Accordion
group: Content
status: Draft
summary: "Folds sections away so people can open only the ones they need."
also: "collapse, expander"
use:
  - "There are several sections and most people need one or two."
avoid:
  - when: "Most people need to read everything."
    instead: "Use headings."
  - when: "There is only one short section."
    instead: "Show it."
demos:
  - { id: main, title: "Accordion" }
keyboard:
  - { key: "Tab", action: "Moves to the next title" }
  - { key: "Enter or Space", action: "Opens or closes it" }
access:
  built:
    - "Each section is a native details element, so it opens with the keyboard and without JavaScript."
    - "Browsers can find words inside closed sections, where they support it."
  you:
    - "Write headings that make sense on their own."
    - "Use heading levels that follow the rest of the page."
words:
  - { good: "How long does it take?", bad: "Timelines", why: "Use the question people have." }
tokens: [action, action-subtle, border, focus, focus-band]
changes:
  - { date: 2027-01-01, text: "Lines now only separate the rows. There is none on top or after the last row." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Do not hide what matters

People miss folded content. Keep fees, deadlines and warnings in plain view.

## Titles

Write titles that tell people what is inside. Questions work well when people really ask them.

## Without JavaScript

It uses the browser's own `details` element, so it always works. Set the same `name` on each item if only one should be open.

---
title: Accordion
group: Content
status: Draft
summary: "Folds sections away so people can open only the ones they need."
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
tokens: [action, action-subtle, border-control, focus, focus-band]
changes:
  - { date: 2026-12-27, text: First version. }
---

## Do not hide what matters

People miss folded content. Keep fees, deadlines and warnings in plain view.

## Titles

Write titles that tell people what is inside. Questions work well when people really ask them.

## Without JavaScript

It uses the browser's own `details` element, so it always works. Set the same `name` on each item if only one should be open.

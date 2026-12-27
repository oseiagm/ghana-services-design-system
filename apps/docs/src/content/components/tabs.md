---
title: Tabs
group: Navigation
status: Draft
summary: "Lets people switch between related sections, one at a time."
use:
  - "Each section makes sense without the others."
  - "People usually need only one of them."
avoid:
  - when: "People need to compare the sections."
    instead: "Show them all, with headings."
  - when: "People must read everything."
    instead: "Show it all, with headings."
  - when: "There are more than about five sections."
    instead: "Use an accordion."
demos:
  - { id: main, title: "Tabs" }
keyboard:
  - { key: "Tab", action: "Moves to the chosen tab, then into its content" }
  - { key: "Left and right arrows", action: "Moves between tabs" }
  - { key: "Home or End", action: "Goes to the first or last tab" }
access:
  built:
    - "Arrow keys move between tabs."
    - "Without JavaScript, people see every section."
  you:
    - "Keep tab names short and different."
    - "Do not put errors inside a hidden tab."
tokens: [action, text, border, border-control, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Without JavaScript

People see a list of links followed by every section, so nothing is hidden from them.

## Labels

Keep labels to one or two words, and put the most used tab first. Do not put required information in a tab people may not open.

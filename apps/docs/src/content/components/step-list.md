---
title: Step list
group: Content
status: Draft
summary: "Explains a process in numbered steps."
use:
  - "People need to do things in order, often away from the screen."
avoid:
  - when: "The order does not matter."
    instead: "Use an ordinary list with bullets."
  - when: "You want to show how far someone has got."
    instead: "Use a timeline or a step indicator."
demos:
  - { id: main, title: "Step list" }
access:
  built:
    - "It is a numbered list, so screen readers say how many steps there are."
  you:
    - "Do not write the numbers yourself in the headings."
words:
  - { good: "Pay the fee", bad: "Payment", why: "Start with a verb." }
tokens: [action, on-action, border-control]
changes:
  - { date: 2027-01-01, text: "Now works in languages that read from right to left." }
  - { date: 2027-01-01, text: "Lined up the text with the middle of the number." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## One action in each step

Start each heading with a verb. If a step has several parts, split it.

## Say how long things take

Put times and costs in the step where they matter.

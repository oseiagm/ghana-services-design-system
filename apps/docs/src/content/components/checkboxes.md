---
title: Checkboxes
group: Forms
status: Draft
summary: "Lets people choose any number of options, or agree to one thing."
use:
  - "People can choose more than one option."
  - "People need to agree to a single statement."
avoid:
  - when: "Only one option can be chosen."
    instead: "Use radios."
  - when: "A setting should change straight away."
    instead: "Use a button."
demos:
  - { id: main, title: "Checkboxes" }
  - { id: single, title: "One statement", note: "Write it so ticking the box means yes." }
  - { id: error, title: "With an error" }
keyboard:
  - { key: "Tab", action: "Moves to the next checkbox" }
  - { key: "Space", action: "Ticks or clears it" }
access:
  built:
    - "The question is read out with the choices."
    - "Labels can be pressed, not only the boxes."
  you:
    - "Start with nothing chosen."
    - "Link each error to the first box."
words:
  - { good: "Which documents do you have? Choose all that apply", bad: "Documents", why: "Say that people can choose more than one." }
tokens: [border-control, page, text, text-muted, danger, focus, focus-band, action, on-action]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Do not tick boxes in advance

People miss choices they did not make. For consent, it must be their decision.

## Say more than one is allowed

Add the hint "Choose all that apply". People may not know that square boxes mean this.

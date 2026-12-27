---
title: Radios
group: Forms
status: Draft
summary: "Lets people choose one option from a short list."
use:
  - "People must choose exactly one option."
  - "There are 10 options or fewer."
avoid:
  - when: "People can choose more than one."
    instead: "Use checkboxes."
  - when: "There are many options."
    instead: "Use a select."
demos:
  - { id: main, title: "Radios" }
  - { id: hints, title: "With hints", note: "Add a hint only where a choice needs explaining." }
  - { id: error, title: "With an error" }
  - { id: boxed, title: "In boxes", note: "For 2 to 4 choices that each need a line of explanation." }
keyboard:
  - { key: "Tab", action: "Moves into or out of the group" }
  - { key: "Arrow keys", action: "Moves between options and chooses one" }
  - { key: "Space", action: "Chooses the current option" }
access:
  built:
    - "The question is read out with the choices."
    - "Arrow keys move between choices."
  you:
    - "Start with nothing chosen."
    - "Do not send the form when someone chooses."
words:
  - { good: "How do you want to pay?", bad: "Payment method selection", why: "Ask a question people would ask." }
tokens: [border-control, page, text, text-muted, danger, focus, focus-band, action]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Do not choose for people

Start with nothing chosen. Add "I am not sure" or "None of these" if that could be a true answer, because people cannot clear a radio.

## Layout

Stack the options, one on each line. Side by side, it is hard to see which label goes with which circle.

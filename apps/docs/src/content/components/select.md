---
title: Select
group: Forms
status: Draft
summary: "Lets people pick one option from a long list."
also: "dropdown list"
use:
  - "There are more than about 10 options, such as regions or districts."
avoid:
  - when: "There are 10 options or fewer."
    instead: "Use radios."
  - when: "People may choose more than one."
    instead: "Use checkboxes."
demos:
  - { id: main, title: "Select" }
  - { id: error, title: "With an error" }
keyboard:
  - { key: "Tab", action: "Moves to the list" }
  - { key: "Up and down arrows", action: "Changes the choice" }
  - { key: "A letter", action: "Jumps to the next option that starts with it" }
access:
  built:
    - "It uses the browser's own list, which works with every keyboard and phone."
  you:
    - "Do not send the form when someone chooses."
words:
  - { good: "Choose a region", bad: "Select", why: "Say what to choose." }
tokens: [border-control, page, text, text-muted, danger, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Try something else first

Lists like this hide the options and are hard for some people to use. Radios are easier when they fit.

## Order

Use alphabetical order unless another order is more helpful. Do not choose an option for people in advance.

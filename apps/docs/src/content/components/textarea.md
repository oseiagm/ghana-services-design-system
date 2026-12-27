---
title: Textarea
group: Forms
status: Draft
summary: "Lets people write a longer answer, such as a description or a complaint."
use:
  - "The answer could be more than one sentence."
avoid:
  - when: "The answer fits on one line."
    instead: "Use a text input."
  - when: "You need several separate facts."
    instead: "Ask a question for each one."
demos:
  - { id: main, title: "Textarea" }
  - { id: count, title: "With a character limit", note: "Counts down as people type. It never cuts off their words." }
  - { id: error, title: "With an error" }
keyboard:
  - { key: "Tab", action: "Moves to the field" }
tokens: [border-control, page, text, text-muted, danger, focus, focus-band]
changes:
  - { date: 2026-12-27, text: First version. }
---

## Character limits

Only set a limit if there is a good reason. Let people go over it, tell them by how much, and check again when they send the form.

## Size

Set `rows` to suit the answer you expect. People can drag the corner to make it taller.

## Accessibility

Screen readers hear the count one second after typing stops, so it does not interrupt.

---
title: Summary list
group: Content
status: Draft
summary: "Shows labels and values, often so people can check their answers."
use:
  - "People check what they entered before they send it."
  - "You show the details of one thing, such as an application."
avoid:
  - when: "You compare several things."
    instead: "Use a table."
demos:
  - { id: main, title: "Summary list" }
  - { id: plain, title: "Without links", note: "For details people cannot change." }
keyboard:
  - { key: "Tab", action: "Moves to each link" }
  - { key: "Enter", action: "Follows the link" }
tokens: [text, border, action, focus, focus-band]
changes:
  - { date: 2026-12-27, text: First version. }
---

## Change links

Take people straight to the question, with their answer filled in. Bring them back here afterwards.

## Accessibility

Each "Change" link has hidden words that say what it changes, so the links make sense when read out alone.

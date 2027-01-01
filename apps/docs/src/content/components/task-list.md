---
title: Task list
group: Content
status: Draft
summary: "Shows the parts of a long application and which ones are done."
use:
  - "An application takes more than one visit."
  - "People can do the parts in any order."
avoid:
  - when: "There are only a few questions."
    instead: "Ask them one after another."
demos:
  - { id: main, title: "Task list" }
keyboard:
  - { key: "Tab", action: "Moves to each link" }
  - { key: "Enter", action: "Follows the link" }
access:
  built:
    - "The status is read out with the task."
  you:
    - "Use the same few status words everywhere."
tokens: [success, info, danger, surface-strong, border, focus, focus-band]
changes:
  - { date: 2027-01-01, text: "Lines now only separate the rows. There is none on top or after the last row." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Save as people go

Save each part when it is finished, and tell people how to come back.

## Status

A task that cannot start yet is not a link. Say in a hint what must happen first if it is not obvious.

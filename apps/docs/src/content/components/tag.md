---
title: Tag
group: Content
status: Draft
summary: "Shows the status of something in one or two words."
also: "badge, status label"
use:
  - "People scan a list to see the state of each item."
avoid:
  - when: "People need to click it."
    instead: "Use a button or a link."
  - when: "It needs a sentence of explanation."
    instead: "Use a notice."
demos:
  - { id: main, title: "Tag" }
access:
  built:
    - "The word gives the meaning, not only the colour."
  you:
    - "Do not make it look like a button."
words:
  - { good: "In review", bad: "Your application is currently being processed", why: "One or two words." }
tokens: [surface-strong, info, success, warning, danger]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Words first

Never depend on the colour. The tag must make sense printed in black and white.

## Keep a short list

Use the same few words for status everywhere in the service.

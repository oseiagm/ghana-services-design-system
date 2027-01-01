---
title: Timeline
group: Content
status: Draft
summary: "Shows what has happened to an application and what comes next."
also: "history, tracker"
use:
  - "People want to know where their application is."
avoid:
  - when: "People are still filling in the form."
    instead: "Use a step indicator."
  - when: "Only the current state matters."
    instead: "Use a tag."
demos:
  - { id: main, title: "Timeline" }
access:
  built:
    - "Each step says if it is done, happening now or still to come, not only by colour."
  you:
    - "Write dates in full."
words:
  - { good: "By 23 March 2027", bad: "In due course", why: "Give a date people can plan around." }
tokens: [action, border-control, page, text-muted]
changes:
  - { date: 2027-01-01, text: "Now works in languages that read from right to left." }
  - { date: 2027-01-01, text: "Lined up the text with the middle of the dot." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Tell people if they must act

For the step that is happening now, say if they need to do something. If they do not, say that too.

## Be honest about delays

If you miss a date, change it here and say why, before people have to call.

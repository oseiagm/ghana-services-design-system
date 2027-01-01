---
title: Details
group: Content
status: Draft
summary: "Hides extra help that only some people need."
also: "disclosure, show and hide"
use:
  - "A few people need more explanation, and it would slow down the rest."
avoid:
  - when: "Most people need it."
    instead: "Show it on the page."
  - when: "There are several sections to choose from."
    instead: "Use an accordion."
demos:
  - { id: main, title: "Details" }
keyboard:
  - { key: "Enter or Space", action: "Opens or closes it" }
access:
  built:
    - "It is a native element, so it opens with the keyboard and without JavaScript."
  you:
    - "Write link text that makes sense when read alone."
words:
  - { good: "Where is my Ghana Card number?", bad: "More information", why: "Use the question people have." }
tokens: [action, action-hover, border-control, focus, focus-band]
changes:
  - { date: 2027-01-01, text: "Now works in languages that read from right to left." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Write the link as a question

Use the question people have in their heads. Avoid "More information".

## Do not hide what matters

Never put costs, deadlines or warnings in here. Many people will not open it.

---
title: Date input
group: Forms
status: Draft
summary: "Lets people type a date they know, such as a date of birth."
use:
  - "People know the date or can read it from a document."
avoid:
  - when: "People need to see days of the week or free appointments."
    instead: "Show the available dates as radios."
demos:
  - { id: main, title: "Date input" }
  - { id: birthday, title: "Date of birth", note: "Lets the browser fill it in." }
  - { id: error, title: "With an error", note: "Mark only the box that is wrong." }
keyboard:
  - { key: "Tab", action: "Moves to the next box" }
access:
  built:
    - "Each box has its own label."
    - "Phones show the number keyboard."
  you:
    - "Accept 3 and 03."
    - "Say which part is wrong in the error."
words:
  - { good: "Date of birth must include a year", bad: "Error in date", why: "Say which part is missing." }
tokens: [border-control, page, text, text-muted, danger, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Three boxes, in this order

Ghana writes the day first. Separate, labelled boxes remove any doubt between 3 April and 4 March.

## What to accept

Accept `3` and `03`, and month names such as `Mar` or `March`. Do not jump to the next box for people. It surprises them and makes mistakes hard to fix.

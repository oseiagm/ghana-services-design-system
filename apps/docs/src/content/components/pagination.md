---
title: Pagination
group: Navigation
status: Draft
summary: "Splits a long list across several pages."
use:
  - "A list is too long to load or read at once."
avoid:
  - when: "People are answering questions in order."
    instead: "Use a button to continue, and a back link."
  - when: "Everything fits on one page."
    instead: "Show it all."
demos:
  - { id: main, title: "Pagination" }
  - { id: first, title: "First page", note: "There is no \"Previous\" on the first page." }
keyboard:
  - { key: "Tab", action: "Moves to each link" }
  - { key: "Enter", action: "Follows the link" }
access:
  built:
    - "The links are in a named navigation area."
    - "The current page is marked for screen readers."
  you:
    - "Put the page number in the page title."
tokens: [action, on-action, action-subtle, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Use pages, not endless scrolling

Pages have an address people can save and share. They also let people reach the footer, and they use less data.

## Tell people where they are

Put the page number in the page title, such as "Search results, page 4 of 12".

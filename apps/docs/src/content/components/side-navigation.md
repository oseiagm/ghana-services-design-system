---
title: Side navigation
group: Navigation
status: Draft
summary: "Lists the pages in one section of a website."
also: "sidebar, side menu"
use:
  - "A section has several pages of equal importance."
avoid:
  - when: "There are only two or three pages."
    instead: "Use links in the text."
  - when: "The content belongs together."
    instead: "Use one page with headings."
demos:
  - { id: main, title: "Side navigation" }
keyboard:
  - { key: "Tab", action: "Moves to each link" }
  - { key: "Enter", action: "Follows the link" }
access:
  built:
    - "The current page is marked by a line and bold text, and for screen readers."
  you:
    - "Give it a name that is different from other menus on the page."
tokens: [action, action-subtle, border, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Order

Put the pages people need most at the top. Use groups with short headings if there are more than about eight.

## On phones

Place it after the main content, or fold it away. People should reach the content first.

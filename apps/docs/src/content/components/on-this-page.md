---
title: On this page
group: Navigation
status: Draft
summary: "Links to the sections of a long page and marks the one being read."
also: "table of contents, summary"
use:
  - "A page has four or more sections and people look for one of them."
avoid:
  - when: "The page is short."
    instead: "Leave it out."
  - when: "The links go to other pages."
    instead: "Use side navigation."
demos:
  - { id: main, title: "On this page" }
keyboard:
  - { key: "Tab", action: "Moves to each link" }
  - { key: "Enter", action: "Follows the link" }
access:
  built:
    - "The links are in a named navigation area."
    - "The section being read is marked for screen readers too."
  you:
    - "Link to real headings."
tokens: [action, surface, border, focus, focus-band]
changes:
  - { date: 2027-01-01, text: "Made it a box with bigger links on phones and tablets." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Match the headings

Use the same words as the headings, so people know they landed in the right place.

## Where it goes

On a wide screen, put it beside the text and let it stay in view. On a phone or tablet, put it above the first section. It turns into a box with bigger links there.

---
title: Search
group: Forms
status: Draft
summary: "Lets people find something by typing words."
use:
  - "There is too much content to browse easily."
avoid:
  - when: "There are only a few pages."
    instead: "Improve the navigation."
demos:
  - { id: main, title: "Search" }
keyboard:
  - { key: "Tab", action: "Moves to the box, then the button" }
  - { key: "Enter", action: "Searches" }
tokens: [border-control, page, text, text-muted, danger, focus, focus-band, action, on-action]
changes:
  - { date: 2026-12-27, text: First version. }
---

## Results

Keep the words people typed in the box. If nothing matches, say so and suggest what to try next.

## Accept other spellings

People spell place names in different ways. Match common variations, and do not depend on accents.

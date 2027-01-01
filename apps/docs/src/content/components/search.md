---
title: Search
group: Forms
status: Draft
summary: "Lets people find something by typing words."
also: "search box"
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
access:
  built:
    - "The box has a label, not only grey text inside it."
    - "The area is marked as search."
  you:
    - "Say how many results there are in the results heading."
words:
  - { good: "Search services", bad: "Search...", why: "Say what is being searched." }
tokens: [border-control, page, text, text-muted, danger, focus, focus-band, action, on-action]
changes:
  - { date: 2027-01-01, text: "You can now change the word on its button with button." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Results

Keep the words people typed in the box. If nothing matches, say so and suggest what to try next.

## Accept other spellings

People spell place names in different ways. Match common variations, and do not depend on accents.

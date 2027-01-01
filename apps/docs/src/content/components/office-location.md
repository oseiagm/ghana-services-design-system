---
title: Office location
group: Content
status: Draft
summary: "Tells people where an office is and how to find it."
also: "address, map, branch, visit us"
use:
  - "People need to come to an office, a clinic or a centre."
avoid:
  - when: "People can do it online or by phone."
    instead: "Say that first, and use contact details."
  - when: "You have many offices."
    instead: "Use a table, with a search or filters."
demos:
  - { id: main, title: "Office location" }
access:
  built:
    - "The address is text, so people can copy it or have it read aloud."
    - "The map link says which office it is for."
  you:
    - "Check the way in yourself before you describe it."
words:
  - { good: "Opposite Kumasi Catering Rest House", bad: "Located within the CBD", why: "Many people find places by what is nearby." }
tokens: [border-control, text, action]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Write the address first

A map is extra. Many people ask for directions by naming a place nearby, so always give one.

## Link to a map

A map inside the page uses a lot of data, and may bring cookies from the company that makes it. A link lets people choose.

## Say what the building is like

Tell people about steps, ramps, lifts and toilets before they travel. Use `access` for this.

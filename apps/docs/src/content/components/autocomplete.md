---
title: Autocomplete
group: Forms
status: Draft
summary: "Lets people find one option in a long list by typing part of it."
also: "combobox, typeahead"
use:
  - "The list is too long to scroll, such as districts, schools or countries."
avoid:
  - when: "There are fewer than about 15 options."
    instead: "Use radios or a select."
  - when: "Any answer is fine."
    instead: "Use a text input."
demos:
  - { id: main, title: "Autocomplete" }
keyboard:
  - { key: "Down or Up arrow", action: "Opens the list and moves through it" }
  - { key: "Enter", action: "Chooses the marked option" }
  - { key: "Escape", action: "Closes the list" }
access:
  built:
    - "The box follows the combobox pattern, so screen readers are told how many choices match."
    - "Without JavaScript, people get an ordinary select."
  you:
    - "Give it a visible label."
    - "Check the answer on the server, because people can leave text that matches nothing."
tokens: [text, text-muted, border-control, page, action, danger, focus, focus-band, action-subtle, on-action, border]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Without JavaScript

People get an ordinary select with the same options. The form sends the same answer either way.

## When nothing matches

If someone types something that is not in the list, no value is sent. Check for this and say "Choose a region from the list".

## Ghanaian letters

Typing e finds ɛ, and o finds ɔ, so people can search with any keyboard.

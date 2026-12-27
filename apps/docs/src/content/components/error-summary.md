---
title: Error summary
group: Forms
status: Draft
summary: "Lists everything that needs fixing at the top of a page, with a link to each one."
use:
  - "A form comes back with one or more errors."
avoid:
  - when: "You want to warn people before they act."
    instead: "Use a notice."
demos:
  - { id: main, title: "Error summary" }
keyboard:
  - { key: "Tab", action: "Moves to each link" }
  - { key: "Enter", action: "Goes to the field with the error" }
access:
  built:
    - "Focus moves to it, so screen readers read it first."
    - "Each link moves to the field with the problem."
  you:
    - "Use the same words here and next to the field."
    - "Add \"Error:\" to the start of the page title."
words:
  - { good: "Enter your phone number", bad: "Invalid input", why: "Say how to fix it, not that it is wrong." }
tokens: [danger, danger-hover, page, text, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## How to show errors

1. Put the summary at the top of the page, above the main heading.
2. Set `focus`, so screen readers start there when the page loads.
3. Add "Error: " to the start of the page title.
4. Show the same words beside each field.

## Writing errors

Say what to do: "Enter your phone number", not "Invalid input". Do not blame people or say sorry.

## Links

Link each error to its field. For radios, checkboxes and dates, link to the first box that needs fixing.

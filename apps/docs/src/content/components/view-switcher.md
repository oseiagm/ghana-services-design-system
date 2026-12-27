---
title: View switcher
group: Navigation
status: Draft
summary: "Lets people see the same results in another way, such as a list or a table."
also: "segmented control, toggle"
use:
  - "The same information is useful in 2 or 3 forms."
avoid:
  - when: "The information itself changes."
    instead: "Use tabs or filters."
  - when: "One view works for everyone."
    instead: "Leave it out."
demos:
  - { id: main, title: "View switcher" }
keyboard:
  - { key: "Tab", action: "Moves to each link" }
  - { key: "Enter", action: "Follows the link" }
access:
  built:
    - "The links are in a named navigation area."
    - "The current view is underlined, not only coloured."
  you:
    - "Move focus sensibly if you change the view without loading a page."
tokens: [action, on-action, action-subtle, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Always choose one first

Show the view most people need when the page opens.

## Keep the words

Do not use icons alone. Few people agree on what they mean.

## Links, not buttons

Each view has its own address, so people can share it or come back to it.

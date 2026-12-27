---
title: Back link
group: Navigation
status: Draft
summary: "Takes people to the page before this one in a series of questions."
use:
  - "People are answering questions one page at a time."
avoid:
  - when: "The page is part of a larger website."
    instead: "Use breadcrumbs."
demos:
  - { id: main, title: "Back link" }
  - { id: named, title: "Naming the page", note: "Say where it goes if that is clearer." }
keyboard:
  - { key: "Tab", action: "Moves to each link" }
  - { key: "Enter", action: "Follows the link" }
access:
  built:
    - "It is an ordinary link, and the arrow is hidden from screen readers."
  you:
    - "Take people to the page they came from, with their answers still there."
tokens: [text, action, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Keep what people entered

When people go back, show the answers they already gave. Never make them type anything twice.

## Where it goes

Put it at the top of the page, before the main heading.

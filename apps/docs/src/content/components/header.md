---
title: Header
group: Page
status: Draft
summary: "Shows whose website this is and links to its main sections."
use:
  - "Every page of a website or service."
avoid:
  - when: "People are filling in a form."
    instead: "Use the header without links, so nothing distracts them."
demos:
  - { id: main, title: "Header" }
  - { id: service, title: "For a form" }
keyboard:
  - { key: "Tab", action: "Moves to each link" }
  - { key: "Enter or Space", action: "Opens or closes the menu on small screens" }
  - { key: "Escape", action: "Closes the menu" }
access:
  built:
    - "The menu button says if it is open or closed."
    - "Escape closes the menu."
  you:
    - "Put a skip link before the header."
    - "Keep the links in the same order on every page."
tokens: [block-green, block-gold, on-block, focus, focus-band]
changes:
  - { date: 2026-12-27, text: First version. }
---

## Your own mark

Use the `logo` slot for your agency's mark. The national flag and coat of arms are protected by the Flag and Arms Protection Act, 1959 (Act 61). Get permission before you use them.

## Links

Use five or fewer, with short names people would use themselves.

## Without JavaScript

On small screens the links stay visible instead of folding behind a button.

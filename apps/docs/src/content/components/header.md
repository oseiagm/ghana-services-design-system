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
  - { id: main, title: "For a ministry" }
  - { id: gold, title: "On gold", note: "For an office whose own colour is gold." }
  - { id: simple, title: "For a small office" }
  - { id: service, title: "For a form" }
keyboard:
  - { key: "Tab", action: "Moves to each link" }
  - { key: "Enter or Space", action: "Opens or closes a menu" }
  - { key: "Escape", action: "Closes the menu" }
access:
  built:
    - "The menu button changes to Close, with a cross, while the menu is open."
    - "Escape closes the menu."
    - "Menus open with a press, never by pointing, so they work by touch and keyboard."
  you:
    - "Put a skip link before the header."
    - "Keep the links in the same order on every page."
tokens: [block-green, block-deep, block-gold, block-red, on-block, focus, focus-band]
changes:
  - { date: 2026-12-27, text: First version. }
  - { date: 2026-12-27, text: "Added colour styles, a line under the name, quick links, search and menus that open." }
---

## Your own mark

Use the `logo` slot for your agency's mark. The national flag and coat of arms are protected by the Flag and Arms Protection Act, 1959 (Act 61). Get permission before you use them.

## Choose only what you need

| Part | Use it when |
| --- | --- |
| `parent` | People should see which ministry or government you belong to. |
| `tone` | Your office has its own look. Green suits most services. White and gold suit a ministry with a crest. |
| `quick` | A few links matter on every page but are not part of the main menu. Use four or fewer. |
| `search` | The website has more pages than the menu can show. |
| Links that open | A section has several pages people go to directly. |

## Links

Use six or fewer, with short names people would use themselves. A menu that opens starts with a link to the whole section.

## Without JavaScript

On small screens the links stay visible instead of folding behind a button.

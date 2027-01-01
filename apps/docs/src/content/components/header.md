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
  - { date: 2027-01-01, text: "Made the search box wider where there is room. It gets narrower beside a long name." }
  - { date: 2027-01-01, text: "You can now change its built-in words with words, for a page in another language." }
  - { date: 2027-01-01, text: "Made the menu bar taller, and added a way to mark the section a page is in. On gold, the search box now looks the same in dark mode, and the line beside the name is dark. On white and green, the search button is light green in dark mode. Added a place after the small links, for a dark mode button." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Your own mark

Use the `logo` slot for your agency's mark. The national flag and coat of arms are protected by the Flag and Arms Protection Act, 1959 (Act 61). Get permission before you use them.

## Choose only what you need

| Part | Use it when |
| --- | --- |
| `parent` | People should see which ministry or government you belong to. |
| `tone` | Your office has its own look. Green suits most services. White and gold suit a ministry with a crest. |
| `quick` | A few links matter on every page but are not part of the main menu. Use four or fewer. |
| `quick-action` | You have a dark mode button. In React it is `quickAction`. |
| `search` | The website has more pages than the menu can show. |
| Links that open | A section has several pages people go to directly. |

## Links

Use six or fewer, with short names people would use themselves. A menu that opens starts with a link to the whole section.

## Without JavaScript

On small screens the links stay visible instead of folding behind a button.

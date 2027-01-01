---
title: Skip link
group: Page
status: Draft
summary: "Lets keyboard users jump past the header to the main content."
use:
  - "Every page. Make it the first thing in the page."
avoid:
  - when: "People need links to sections of a long page."
    instead: "Add a list of links under the heading."
demos:
  - { id: main, title: "Skip link", note: "Click just above this line, then press Tab to see it." }
keyboard:
  - { key: "Tab", action: "Shows the link" }
  - { key: "Enter", action: "Jumps to the main content" }
access:
  built:
    - "It appears when it gets focus, and is the first thing in the page."
  you:
    - "Check that it moves focus to the main content on every page."
tokens: [block-gold, on-gold, focus-band]
changes:
  - { date: 2027-01-01, text: "It is now a small box that floats in the top corner, not a bar across the page. The page no longer moves when it shows." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Setting it up

Put `id="main"` and `tabindex="-1"` on your `<main>` element, so keyboard focus moves there as well as the view.

## Who it helps

People who use a keyboard, a switch or a screen reader. Without it, they pass every menu link on every page.

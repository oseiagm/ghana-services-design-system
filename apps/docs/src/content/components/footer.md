---
title: Footer
group: Page
status: Draft
summary: "Closes every page with contact details, legal links and who runs the website."
use:
  - "Every page of a website or service."
avoid:
  - when: "The information is needed to finish a task."
    instead: "Put it in the page itself."
demos:
  - { id: main, title: "For a ministry" }
  - { id: simple, title: "For a small office" }
keyboard:
  - { key: "Tab", action: "Moves to each link" }
  - { key: "Enter", action: "Follows the link" }
access:
  built:
    - "Links have good contrast on the dark background in both modes."
  you:
    - "Always link to your accessibility page."
tokens: [block-deep, block-gold, on-block, focus, focus-band]
changes:
  - { date: 2027-01-01, text: "Added a gold line along the top." }
  - { date: 2027-01-01, text: "You can now change its built-in words with words, for a page in another language." }
  - { date: 2027-01-01, text: "Added the digital address from Ghana Post, and made the last line slimmer. The lines under the headings stay level when a heading is long. There is more space above and below on wide screens." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## What to include

Always link to contact details, an accessibility page and a privacy page. Say who runs the website once: set `name` to show it at the top, or write it in the last line if you have no name there. A ministry can add its mark, opening hours and social accounts. Put your mark in the `mark` slot.

The national flag and coat of arms are protected by the Flag and Arms Protection Act, 1959 (Act 61). Get permission before you use them.

## What to leave out

Do not repeat the whole menu. Partner logos rarely help anyone.

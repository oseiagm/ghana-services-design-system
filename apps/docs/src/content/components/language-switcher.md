---
title: Language switcher
group: Page
status: Draft
summary: "Lets people read the same page in another language."
use:
  - "The whole page, and the pages it leads to, are translated by people."
avoid:
  - when: "Only a few pages are translated."
    instead: "Link to them from the page itself."
demos:
  - { id: main, title: "Language switcher" }
keyboard:
  - { key: "Tab", action: "Moves to each link" }
  - { key: "Enter", action: "Follows the link" }
tokens: [action, text, focus, focus-band]
changes:
  - { date: 2026-12-27, text: First version. }
---

## Names, not flags

Write each language the way its speakers do. Flags stand for countries, not languages. The names in this example still need checking by speakers.

## Stay on the same page

Take people to the same page in the new language, not to the home page. Set `lang` on the page, so screen readers use the right voice.

## Do not rely on machine translation

A mistake about a fee or a deadline can cost someone. Have a speaker check every page.

---
title: Card
group: Content
status: Draft
summary: "Links to a page, with a title, a short summary and sometimes a photo."
use:
  - "People choose between a few pages of the same kind."
avoid:
  - when: "There are many items, or people compare details."
    instead: "Use a table or a list of links."
  - when: "It does not lead anywhere."
    instead: "Use a heading and text."
demos:
  - { id: main, title: "Card" }
  - { id: grid, title: "Several cards" }
keyboard:
  - { key: "Tab", action: "Moves to each link" }
  - { key: "Enter", action: "Follows the link" }
access:
  built:
    - "Only the title is a link, so screen readers do not read out the whole card."
    - "The whole card can be pressed."
  you:
    - "Do not put a second link or button inside."
    - "Leave the alt text empty if the picture only decorates."
words:
  - { good: "Renew your driver's licence", bad: "Read more", why: "Make the title say where it goes." }
tokens: [page, border, action, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## One link

The whole card can be clicked, but there is only one link, in the title. Do not add buttons or other links inside.

## Photos

Use real photos that show something useful, through the `media` slot. Leave the photo out if it only decorates.

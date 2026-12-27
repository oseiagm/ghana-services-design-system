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
tokens: [page, border, action, focus, focus-band]
changes:
  - { date: 2026-12-27, text: First version. }
---

## One link

The whole card can be clicked, but there is only one link, in the title. Do not add buttons or other links inside.

## Photos

Use real photos that show something useful, through the `media` slot. Leave the photo out if it only decorates.

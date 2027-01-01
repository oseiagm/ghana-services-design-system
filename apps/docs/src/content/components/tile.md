---
title: Tile
group: Navigation
status: Draft
summary: "A large link with an icon, for the way in to a service or topic."
also: "link box, service card"
use:
  - "People choose between a few topics or services, such as on a home page."
avoid:
  - when: "Each item needs a picture or a summary of a page."
    instead: "Use a card."
  - when: "There is one main thing to do."
    instead: "Use a button."
  - when: "There are more than about nine."
    instead: "Use a list of links."
demos:
  - { id: main, title: "Tiles" }
keyboard:
  - { key: "Tab", action: "Moves to each link" }
  - { key: "Enter", action: "Follows the link" }
access:
  built:
    - "Only the title is a link, and the whole tile can be pressed."
    - "The icon is hidden from screen readers."
  you:
    - "Put the tiles in a list."
    - "Use heading levels that follow the rest of the page."
words:
  - { good: "Work", bad: "Directorate of Labour Affairs", why: "Use the word people would look for." }
tokens: [surface, action, block-green, on-block, focus, focus-band]
changes:
  - { date: 2027-01-01, text: "Put the icon above the text, made the title bigger, and filled the tile with green on hover." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Make them match

Give every tile in a group the same parts. If one has a line of text, they all should.

## The words matter most

An icon helps people find a tile again. It does not explain it, so the title must make sense alone.

## Order

Put what people need most first, not what the organisation thinks is most important.

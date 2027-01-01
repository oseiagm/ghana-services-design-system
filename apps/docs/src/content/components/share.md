---
title: Share
group: Page
status: Draft
summary: "Lets people send the page to someone else."
use:
  - "People often help each other with this, such as a parent sending a form to a relative."
avoid:
  - when: "The page shows personal details."
    instead: "Leave it out."
  - when: "The page is a step in a form."
    instead: "Leave it out."
demos:
  - { id: main, title: "Share" }
keyboard:
  - { key: "Tab", action: "Moves to each link and button" }
  - { key: "Enter", action: "Opens the link, or copies the address" }
access:
  built:
    - "The ways to share are a list with words, not icons alone."
    - "Screen readers are told when the link is copied."
  you:
    - "Use the page's real title and address."
tokens: [action, focus, focus-band]
changes:
  - { date: 2027-01-01, text: "You can now change the words on its buttons with words, for a page in another language." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Few and useful

Offer the ways people really use. WhatsApp, email and copying the link are enough for most pages.

## No trackers

These are ordinary links. Do not add share buttons from social networks, because they can follow people around the web.

## Without JavaScript

The copy button appears only when it can work.

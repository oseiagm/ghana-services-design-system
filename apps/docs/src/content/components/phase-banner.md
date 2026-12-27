---
title: Phase banner
group: Page
status: Draft
summary: "Tells people a service is new and asks what they think of it."
use:
  - "A service is still being tested or improved."
avoid:
  - when: "The service has a fault right now."
    instead: "Use a notice."
  - when: "The service is finished."
    instead: "Remove the banner."
demos:
  - { id: main, title: "Phase banner" }
keyboard:
  - { key: "Tab", action: "Moves to each link" }
  - { key: "Enter", action: "Follows the link" }
access:
  built:
    - "The text is in the normal reading order."
  you:
    - "Say what the word, such as Trial, means for people."
tokens: [info, info-subtle, border, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Ask for one thing

Link to a short form. Do not ask people to register before they can comment.

## Where it goes

Put it directly under the header.

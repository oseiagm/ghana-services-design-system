---
title: Feedback
group: Page
status: Draft
summary: "Asks if a page helped, with one press."
use:
  - "You will read the answers and use them to improve the page."
avoid:
  - when: "People have just finished a task."
    instead: "Link to a short form from the confirmation page."
  - when: "Something is wrong with their application."
    instead: "Give them contact details."
demos:
  - { id: main, title: "Feedback" }
keyboard:
  - { key: "Tab", action: "Moves to each button and link" }
  - { key: "Enter or Space", action: "Sends the answer" }
access:
  built:
    - "Both answers are ordinary buttons in a form."
  you:
    - "Move people to a page that says thank you."
tokens: [surface, border-control, action, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Where it goes

Put it at the end of the page, just above the footer.

## After someone answers

Say thank you on the next page. If they said no, ask one open question: "What were you looking for?" Tell them not to include personal details.

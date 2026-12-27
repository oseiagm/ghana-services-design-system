---
title: Account menu
group: Page
status: Draft
summary: "Shows that someone is signed in and gives them their account links."
also: "user menu, dropdown"
use:
  - "People sign in to your service."
avoid:
  - when: "People do not sign in."
    instead: "Leave it out."
  - when: "There is only one account link."
    instead: "Show the link and a sign out button."
demos:
  - { id: main, title: "Account menu" }
keyboard:
  - { key: "Enter or Space", action: "Opens or closes the menu" }
  - { key: "Tab", action: "Moves through the links" }
  - { key: "Escape", action: "Closes the menu" }
access:
  built:
    - "The menu opens without JavaScript."
    - "Escape closes it and moves focus back to the button."
  you:
    - "Name the button with words, not only an icon."
    - "Warn people before you sign them out."
tokens: [page, border-control, action, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Think about shared phones

People borrow phones and use internet cafes. So:

- keep the name inside the menu, not on the page
- always include "Sign out"
- sign people out after a while, and warn them first

## Where it goes

Put it at the end of the header. Add `data-end` if the menu would run off the edge of the screen.

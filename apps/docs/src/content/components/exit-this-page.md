---
title: Exit this page
group: Navigation
status: Draft
summary: "Lets people leave a page quickly if someone might see it."
also: "quick exit"
use:
  - "The page is about something that could put people in danger, such as violence at home."
avoid:
  - when: "The page is private but not dangerous."
    instead: "Leave it out. Seeing it can worry people."
demos:
  - { id: main, title: "Exit this page", note: "This leaves the design system and opens a weather search." }
keyboard:
  - { key: "Enter", action: "Leaves the page" }
  - { key: "Shift three times", action: "Leaves the page from anywhere on it" }
access:
  built:
    - "It is a link, so it works without JavaScript."
  you:
    - "Tell people about the Shift key before they need it."
    - "Test that it does not clash with sticky keys, which some people turn on by pressing Shift five times."
tokens: [danger, danger-hover, on-danger, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## It does not hide everything

The page stays in the browser's history. Tell people this before they start, and explain how to use a private window or clear the history.

## Choose where it goes

Send people to a page that nobody would wonder about, such as the weather. It should load fast.

## Do not remember answers

After leaving, going back should not show what was typed. Tell the browser not to keep the page, with `Cache-Control: no-store`.

## Test it with experts

Before you use this, talk to people who support survivors. We have not tested it with them.

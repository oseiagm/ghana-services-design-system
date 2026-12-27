---
title: One-time code
group: Forms
status: Draft
summary: "Lets people type a code you sent to their phone."
use:
  - "You need to check that a phone number belongs to someone."
avoid:
  - when: "People can prove it another way with less effort."
    instead: "Do that. Every code is a chance to give up."
demos:
  - { id: main, title: "One-time code" }
  - { id: error, title: "Error" }
keyboard:
  - { key: "Tab", action: "Moves to the box" }
tokens: [text, text-muted, border-control, page, action, danger, focus, focus-band]
changes:
  - { date: 2026-12-27, text: First version. }
---

## Use one box

Six small boxes look neat, but they are hard to paste into, hard to correct and confusing to hear read out. One box lets the phone fill the code in by itself.

## Give people time

- Let a code last at least 10 minutes. Networks can be slow.
- Offer to send it again, or to call and read it out.
- Accept spaces, and remove them yourself.

## Keep people safe

In the text message, say which service it is for, and that you will never call to ask for it.

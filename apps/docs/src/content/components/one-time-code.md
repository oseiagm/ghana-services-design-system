---
title: One-time code
group: Forms
status: Draft
summary: "Lets people type a code you sent to their phone."
also: "OTP, verification code"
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
access:
  built:
    - "Phones can fill in the code by themselves."
    - "There is one box, so it can be pasted into and corrected."
  you:
    - "Give people at least 10 minutes."
    - "Offer a way that does not need a text message."
words:
  - { good: "We sent 6 numbers to 024 000 0000", bad: "Enter OTP", why: "Avoid short forms such as OTP." }
tokens: [text, text-muted, border-control, page, action, danger, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Use one box

Six small boxes look neat, but they are hard to paste into, hard to correct and confusing to hear read out. One box lets the phone fill the code in by itself.

## Give people time

- Let a code last at least 10 minutes. Networks can be slow.
- Offer to send it again, or to call and read it out.
- Accept spaces, and remove them yourself.

## Keep people safe

In the text message, say which service it is for, and that you will never call to ask for it.

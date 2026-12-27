---
title: Password input
group: Forms
status: Draft
summary: "Lets people type a password, and see it if they want to."
use:
  - "People sign in or make a new password."
avoid:
  - when: "You need a code you sent them."
    instead: "Use a one-time code."
  - when: "You want a mobile money PIN."
    instead: "Never ask for one. People enter it only on their own phone."
demos:
  - { id: main, title: "Password input" }
  - { id: new, title: "Making a new password", note: "Say the rules before people start, not after they get it wrong." }
keyboard:
  - { key: "Tab", action: "Moves to the box, then to the Show button" }
  - { key: "Enter or Space", action: "Shows or hides the password when the button has focus" }
access:
  built:
    - "The Show button is named, and says when the password is showing."
    - "Password managers and pasting work."
  you:
    - "Say the rules before people type."
    - "Do not make people remember or work out a puzzle to sign in."
words:
  - { good: "Use at least 12 characters", bad: "Use 1 capital, 1 number and 1 symbol", why: "Length protects people better, and is easier to do." }
tokens: [text, text-muted, border-control, page, action, danger, focus, focus-band, on-action]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Let people paste

Do not block pasting or password managers. They help people use longer passwords.

## Keep the rules simple

Ask for length, not for symbols and capitals. Do not make people change a password unless it has leaked.

## Without JavaScript

The Show button appears only when it can work.

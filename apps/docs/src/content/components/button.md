---
title: Button
group: Forms
status: Draft
summary: Lets people do something, such as send an application, save their answers or pay a fee.
use:
  - Someone needs to send, save, start or confirm something.
  - There is one main thing to do on the page, and it should stand out.
avoid:
  - when: People are only moving to another page.
    instead: Use a link.
  - when: People are choosing between options.
    instead: Use radios or checkboxes.
demos:
  - { id: main, title: Button }
  - { id: styles, title: Choosing a style, note: "Use one primary button on a page. Everything else is secondary, tonal or quiet." }
  - { id: danger, title: Destructive action, note: "For actions that cannot be undone. Always ask people to confirm first." }
  - { id: large, title: Large, note: "For the first step of a service. It is a link, because it takes people to a new page." }
  - { id: icon, title: With an icon, note: "An icon supports the words. It never replaces them." }
  - { id: loading, title: Working, note: "Shows that the button has been pressed. It stays focusable, so screen reader users do not lose their place." }
keyboard:
  - { key: Tab, action: Moves to the button }
  - { key: Enter, action: Presses the button or follows the link }
  - { key: Space, action: Presses the button. Does nothing on a link }
access:
  built:
    - "The target is at least 44 pixels high."
    - "Focus is easy to see on any background."
    - "A button that is not ready can still be reached and read out."
  you:
    - "A button marked as disabled can still be pressed. Your code must ignore the press."
    - "Use a button to do something and a link to go somewhere."
    - "Say what happens next in the button's words."
words:
  - { good: "Send application", bad: "Submit", why: "Say what will happen." }
tokens: [action, action-hover, on-action, action-subtle, danger, on-danger, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Writing the label

Start with a verb and say exactly what happens: "Pay GH₵ 150.00", not "Submit". Write it in sentence case. Use the same words on the next page, so "Send application" leads to "Application sent".

## Placing buttons

Line buttons up with the left edge of the form. Put the main action first. On a phone, buttons in a group fill the width so they are easy to reach.

## Avoid disabled buttons

A greyed-out button does not tell people what is missing. Leave it active, and when someone presses it, show them what to fix.

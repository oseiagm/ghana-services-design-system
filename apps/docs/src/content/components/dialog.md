---
title: Dialog
group: Content
status: Draft
summary: "Interrupts people to confirm something they cannot undo."
also: "modal, pop-up"
use:
  - "People are about to delete or cancel something for good."
avoid:
  - when: "You want to share news or ask for feedback."
    instead: "Use a notice."
  - when: "People need to fill in several fields."
    instead: "Use a new page."
demos:
  - { id: main, title: "Dialog" }
keyboard:
  - { key: "Tab", action: "Moves between the buttons and stays inside" }
  - { key: "Escape", action: "Closes it and changes nothing" }
  - { key: "Enter or Space", action: "Presses the button" }
access:
  built:
    - "Focus moves in, stays in and returns to the button."
    - "Escape closes it."
  you:
    - "Give it a clear title."
    - "Do not open it without someone pressing something."
words:
  - { good: "Cancel your application?", bad: "Are you sure?", why: "Say what is about to happen." }
tokens: [page, text, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Ask a clear question

Use the title to ask it, and name each button after what it does. "Keep application" is clearer than "No".

## Without JavaScript

New browsers open it on their own. Older ones need the optional script, so link to a page that asks the same question as a fallback.

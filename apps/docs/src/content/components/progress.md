---
title: Progress
group: Content
status: Draft
summary: "Shows that something is happening, and how much is left."
also: "loading bar, spinner"
use:
  - "Something takes more than about two seconds, such as an upload."
avoid:
  - when: "It is a form with several steps."
    instead: "Use a step indicator."
  - when: "It is quick."
    instead: "Show nothing. Flashes are distracting."
demos:
  - { id: main, title: "When you know how much" }
  - { id: waiting, title: "When you do not know" }
access:
  built:
    - "It is a native element, so screen readers can read how much is done."
    - "The movement stops for people who ask for less motion."
  you:
    - "Say in words when it is finished."
words:
  - { good: "Uploading passport.jpg", bad: "Please wait", why: "Say what is happening." }
tokens: [action, border-control, surface-strong]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Say what is happening

"Uploading passport.jpg" is better than "Loading". If it takes long, say how long it usually takes.

## Tell screen readers at the end

When it finishes, put a message such as "Upload finished" in an element with `role="status"`.

## Less motion

The moving bar becomes still stripes for people who ask their device for less motion.

---
title: Text input
group: Forms
status: Draft
summary: "Lets people type a short answer, such as a name, a number or an email address."
use:
  - "The answer fits on one line."
  - "You cannot guess the answer, so you cannot offer choices."
avoid:
  - when: "The answer could be more than a sentence."
    instead: "Use a textarea."
  - when: "There are only a few possible answers."
    instead: "Use radios."
  - when: "You are asking for a date."
    instead: "Use a date input."
demos:
  - { id: main, title: "Text input" }
  - { id: error, title: "With an error", note: "Say what went wrong and how to fix it. Keep what the person typed." }
  - { id: amount, title: "Money", note: "Name the currency in the label, because screen readers skip the GH₵ box." }
  - { id: code, title: "Reference numbers", note: "Makes 1, I and l, and 0 and O, easier to tell apart." }
keyboard:
  - { key: "Tab", action: "Moves to the field" }
access:
  built:
    - "The hint and the error are read out with the label."
    - "The border has enough contrast to see."
  you:
    - "Never use grey text inside the box as the label."
    - "Set autocomplete for names, phone numbers and addresses."
words:
  - { good: "Full name, as it appears on your Ghana Card", bad: "Name", why: "Say exactly what you need." }
tokens: [border-control, page, text, text-muted, danger, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Labels and hints

Always show a label above the field. Placeholder text disappears when people type, so never use it as a label. Use a hint for help most people need, and keep it to one sentence.

## Size

Match the width to the answer. A short box for a short number tells people what you expect.

## Help people fill it in

Set `autocomplete` for details about the person, such as `name`, `email` or `tel`. For whole numbers use `inputmode="numeric"`, not `type="number"`, which can change the value when people scroll.

## Checking answers

Accept spaces, hyphens and capital letters, and tidy them yourself. Check when people send the form, not while they type.

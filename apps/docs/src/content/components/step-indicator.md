---
title: Step indicator
group: Navigation
status: Draft
summary: "Shows how far someone is through a form with a few steps."
also: "stepper, wizard"
use:
  - "A form has 3 to 6 steps, always in the same order."
avoid:
  - when: "Steps change with the answers people give."
    instead: "Leave it out, as the count would be wrong."
  - when: "People can do the parts in any order."
    instead: "Use a task list."
demos:
  - { id: main, title: "Step indicator" }
access:
  built:
    - "Finished steps are announced as done."
    - "The current step is marked for screen readers."
  you:
    - "Put the step in the page title too."
tokens: [action, border-control, text, text-muted]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Where it goes

Put it above the page heading, on every step.

## On a phone

The names do not fit, so people see "Step 2 of 3: Check" above the bar.

## Not a menu

The steps are not links. To go back, people use the back link, or "Change" on the check answers page.

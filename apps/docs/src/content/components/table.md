---
title: Table
group: Content
status: Draft
summary: "Shows facts in rows and columns so people can look things up and compare."
use:
  - "People compare values, such as fees or dates."
avoid:
  - when: "You want to lay out a page."
    instead: "Use CSS grid."
  - when: "Each item has only one fact."
    instead: "Use a list."
  - when: "People check answers they gave."
    instead: "Use a summary list."
demos:
  - { id: main, title: "Table", note: "Example fees, not real ones." }
keyboard:
  - { key: "Tab", action: "Moves to the table when it is too wide for the screen" }
  - { key: "Left and right arrows", action: "Scrolls it" }
access:
  built:
    - "Wide tables scroll by themselves, and the keyboard can scroll them."
  you:
    - "Give it a caption."
    - "Mark the header cells."
    - "Do not use a table for layout."
tokens: [text, border, focus, focus-band]
changes:
  - { date: 2027-01-01, text: "Text in the column after a column of numbers now has more space before it." }
  - { date: 2027-01-01, text: "The last row no longer has a line below it." }
  - { date: 2027-01-01, text: "Now works in languages that read from right to left." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Caption

Say what the table shows, so people can decide whether to read it.

## Numbers

Set `number` on columns of figures. They line up on the right, so sizes are easy to compare. Put the unit in the heading.

## Small screens

Wide tables scroll sideways inside their own box. Remove columns people do not need first.

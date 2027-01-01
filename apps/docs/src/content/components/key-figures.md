---
title: Key figures
group: Content
status: Draft
summary: "Shows a few important numbers in large type."
also: "statistics, stats"
use:
  - "Two to four numbers are the main point of the page."
avoid:
  - when: "There are more than four, or people compare them."
    instead: "Use a table."
  - when: "The number needs a long explanation."
    instead: "Write a sentence."
demos:
  - { id: main, title: "Key figures", note: "Figures from the Ghana Statistical Service." }
access:
  built:
    - "They are a list, so screen readers say how many there are."
    - "Each number is read out with its label."
  you:
    - "Write out what the number means in the text as well."
words:
  - { good: "9 days, the average wait", bad: "9.27 days mean TAT", why: "Round it, and use plain words." }
tokens: [text, text-muted]
changes:
  - { date: 2027-01-01, text: "Removed the bar on top of each number." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Give the number a meaning

"8,910" says little alone. Add what it counts, and how it compares.

## Keep them true

Say when the figures are from and link to the full data.

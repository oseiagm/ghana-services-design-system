---
title: File upload
group: Forms
status: Draft
summary: "Lets people send a document or photo from their device."
use:
  - "You cannot decide without seeing the document."
avoid:
  - when: "You only need facts from the document."
    instead: "Ask for them in a text input."
  - when: "You already hold the document."
    instead: "Do not ask again."
demos:
  - { id: main, title: "File upload" }
  - { id: error, title: "With an error" }
keyboard:
  - { key: "Tab", action: "Moves to the upload box" }
  - { key: "Enter or Space", action: "Opens the file chooser" }
tokens: [border-control, page, text, text-muted, danger, focus, focus-band, surface, action]
changes:
  - { date: 2026-12-27, text: First version. }
---

## Think about data costs

Photos from a phone can be large, and people pay for every megabyte. Accept large files and shrink them, or say the limit before people choose.

## Offer another way

Some people cannot upload. Tell them where they can hand in a copy.

## Checking files

`accept` only filters the list. Check the type and size on your server, and scan files for viruses.

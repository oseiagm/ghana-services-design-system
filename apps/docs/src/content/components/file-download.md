---
title: File download
group: Content
status: Draft
summary: "Links to a file, with its type and size."
use:
  - "People need a file to keep, print or fill in."
avoid:
  - when: "The information could be a web page."
    instead: "Make it a web page. It is easier to read on a phone."
demos:
  - { id: main, title: "File download" }
keyboard:
  - { key: "Tab", action: "Moves to each link" }
  - { key: "Enter", action: "Follows the link" }
tokens: [border-control, action, action-subtle, text-muted, focus, focus-band]
changes:
  - { date: 2026-12-27, text: First version. }
---

## Always say the size

People often pay for data by the megabyte. The size lets them decide before they press.

## Offer something other than PDF

PDFs are hard to read on a phone and for screen readers. Put the same information on a page, and share figures as CSV.

---
title: Notice
group: Content
status: Draft
summary: "Draws attention to something important on a page."
also: "alert, banner message"
use:
  - "People could miss something that would cost them time or money."
  - "Something has just happened, such as a payment going through."
avoid:
  - when: "People made mistakes in a form."
    instead: "Use an error summary."
  - when: "Everything on the page is important."
    instead: "Use headings and short paragraphs."
demos:
  - { id: main, title: "Notice" }
  - { id: success, title: "Success" }
  - { id: warning, title: "Warning" }
  - { id: danger, title: "Problem" }
access:
  built:
    - "An icon and a heading give the meaning, not only the colour."
  you:
    - "Set the live option only when a notice appears without a new page loading."
words:
  - { good: "Offices close early on 5 March", bad: "Important notice", why: "Put the news in the heading." }
tokens: [info, info-subtle, success, success-subtle, warning, warning-subtle, danger, danger-subtle]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Use one at a time

People start to ignore notices when there are several on a page.

## Write the point in the title

"Online payments are not working" helps more than "Important". Colour and icon only support the words.

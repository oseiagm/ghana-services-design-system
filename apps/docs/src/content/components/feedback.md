---
title: Feedback
group: Page
status: Draft
summary: "Asks if a page helped, with one press."
use:
  - "You will read the answers and use them to improve the page."
avoid:
  - when: "People have just finished a task."
    instead: "Link to a short form from the confirmation page."
  - when: "Something is wrong with their application."
    instead: "Give them contact details."
demos:
  - { id: main, title: "Feedback" }
keyboard:
  - { key: "Tab", action: "Moves to each button and link" }
  - { key: "Enter or Space", action: "Sends the answer" }
access:
  built:
    - "Both answers are ordinary buttons in a form."
    - "The thank-you message gets focus, so screen readers hear it."
    - "Without JavaScript, or if sending fails, the form goes to the next page as usual."
  you:
    - "Make the page at the form's address say thank you too, for people without JavaScript."
tokens: [surface, success-subtle, border-control, action, focus, focus-band]
changes:
  - { date: 2027-01-01, text: "Added wide, which makes it as wide as the page so that it sits on the footer." }
  - { date: 2027-01-01, text: "You can now change its built-in words with words, for a page in another language." }
  - { date: 2027-01-01, text: "Added a thank-you message that shows in place, without leaving the page." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Where it goes

Put it at the end of the page, just above the footer. Add `wide` to make it as wide as the page, so that it sits on the footer. Leave no space under it.

## After someone answers

Add `thanks` to say thank you in the same place, so people can carry on reading. Leave it out to send people to the next page instead.

Use the next page when you want to ask more. If they said no, ask one open question: "What were you looking for?" Tell them not to include personal details.

## Where the answer goes

The form sends `useful`, which is `yes` or `no`, to the address in `action`. With `thanks`, that address must be on the same website. To send the answer another way, listen for the `gs:feedback` event, cancel it, and read `event.detail.answer`.

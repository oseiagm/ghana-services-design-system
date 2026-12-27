---
title: Email sign-up
group: Page
status: Draft
summary: "Lets people ask for news by email."
also: "newsletter, subscribe"
use:
  - "You send updates that people have asked for, and you will keep sending them."
avoid:
  - when: "People need to hear about their own application."
    instead: "Ask how to contact them in the form."
  - when: "You have not yet decided what to send."
    instead: "Leave it out."
demos:
  - { id: main, title: "Email sign-up" }
keyboard:
  - { key: "Tab", action: "Moves to the box, the button and the link" }
  - { key: "Enter", action: "Sends the form" }
access:
  built:
    - "The form is named by its heading."
    - "Browsers can fill in the address."
  you:
    - "Show an error next to the box, with words that help."
words:
  - { good: "One email a month about fees and dates", bad: "Subscribe to our newsletter", why: "Say what people get, and how often." }
tokens: [action-subtle, action, border-control, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Say what people will get

Say what you send and how often, before they sign up.

## Ask for one thing

Ask only for the email address. Send a message to confirm it, so that nobody can sign up someone else.

## Offer another way

Not everyone uses email. If you can, offer text messages too.

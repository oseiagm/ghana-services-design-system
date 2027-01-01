---
title: Official banner
group: Page
status: Draft
summary: Tells people a website is run by the government, and shows them how to check.
use:
  - A public body runs the website and has the authority to say so.
  - People might worry that the website is fake, such as when they pay or share personal details.
avoid:
  - when: The website is a prototype, a proposal or run by anyone else.
    instead: Say plainly who runs it.
  - when: The address does not have an official ending.
    instead: Move to an official address first.
demos:
  - { id: main, title: Official banner }
keyboard:
  - { key: Tab, action: "Moves to \"How to check\"" }
  - { key: Enter or Space, action: Opens or closes the advice }
access:
  built:
    - "It is a labelled region, so screen reader users can find it or skip it."
    - "The help opens with the keyboard and without JavaScript."
  you:
    - "Use it only on real government websites."
    - "The flag is decoration. Keep the words, because they carry the meaning."
tokens: [surface-strong, text, action, focus, focus-band]
changes:
  - { date: 2027-01-01, text: "You can now change its built-in words with words, for a page in another language." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Where it goes

Put it at the very top of every page, above the header. Keep the wording the same across the whole website.

## Only use it if it is true

People use this line to tell real websites from fake ones. It loses its value the first time it appears on a website the government does not run. This design system is an independent proposal, so its own website does not use the banner.

## Naming the owner

Set `owner` to name one ministry or agency. Set `domain` if your official address does not end in `.gov.gh`.

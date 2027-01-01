---
title: Navigation list
group: Navigation
status: Draft
summary: "Full-width links in rows, each with a line of text and an arrow."
also: "link list, menu list"
use:
  - "People choose from a list of pages, and each needs a few words of explanation."
  - "Most people are on phones."
avoid:
  - when: "These are the main ways in to your service."
    instead: "Use tiles. They stand out more."
  - when: "The links go to other pages in the same section."
    instead: "Use side navigation."
  - when: "The links are news or dates."
    instead: "Use a news list or an event list."
demos:
  - { id: main, title: "Navigation list" }
  - { id: amount, title: "With an amount", note: "Use value for a price or total, and valueText for what it depends on." }
keyboard:
  - { key: "Tab", action: "Moves to each link" }
  - { key: "Enter", action: "Follows the link" }
access:
  built:
    - "Only the title is a link, and the whole row can be pressed."
    - "The icons and arrows are hidden from screen readers."
  you:
    - "Put a heading above the list that says what it is for."
words:
  - { good: "Check an application", bad: "Application status portal", why: "Say what people can do there." }
tokens: [border, action, action-subtle, focus, focus-band]
changes:
  - { date: 2027-01-01, text: "First version." }
---

## Make the rows match

Give every row the same parts. If one has an icon or a line of text, they all should.

## Prices and totals

Put the amount in `value`, and keep it short: "Free" or "GH₵ 200.00". Put any condition in `valueText`, such as "or GH₵ 30.00 from age 25". The amounts then line up, so people can compare them.

## Order

Put what people need most first. Use A to Z only when people know the name of what they want.

## How many

Up to about ten rows is easy to read. Group longer lists under headings.

---
title: Filters
group: Forms
status: Draft
summary: "Lets people narrow a list with a few quick choices."
also: "chips, facets"
use:
  - "People look through a long list, such as notices or jobs, and there are up to 6 filters."
avoid:
  - when: "There are more than 6 choices."
    instead: "Use checkboxes, and show what people chose above the list."
  - when: "People choose one way to see the same list."
    instead: "Use a view switcher."
  - when: "You want to show a status."
    instead: "Use a tag."
demos:
  - { id: main, title: "Filters", note: "People can choose more than one." }
  - { id: applied, title: "Filters in use", note: "Put this above the results, so that people can see and undo their choices." }
keyboard:
  - { key: "Tab", action: "Moves to each filter" }
  - { key: "Space", action: "Turns a filter on or off" }
  - { key: "Enter", action: "Removes a filter that is in use" }
access:
  built:
    - "They are checkboxes, so screen readers say which ones are on."
    - "A tick shows the choice as well as colour."
  you:
    - "Tell screen readers when the number of results changes."
tokens: [border-control, action, on-action, action-subtle, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Show the number of results

Say how many results are left, such as "12 services". Put it in an element with `role="status"` if the list changes without loading a new page.

## Do not lead to nothing

If no result matches, say so and offer to clear the filters.

## Without JavaScript

The filters are checkboxes in a form. Add a button such as "Show results", and the page works for everyone.

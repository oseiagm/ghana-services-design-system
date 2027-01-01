---
title: Person card
group: Content
status: Draft
summary: "Introduces someone who runs or represents an office."
also: "leadership, team, profile, people"
use:
  - "You want people to know who leads an office, a board or a team."
avoid:
  - when: "You are listing many staff."
    instead: "Use a table with names, jobs and phone numbers."
  - when: "People only need help."
    instead: "Use contact details."
demos:
  - { id: main, title: "People" }
access:
  built:
    - "Each name is a heading, so screen reader users can jump between people."
    - "Without a photo, the first letters of the name show. Screen readers skip them."
  you:
    - "Leave the photo description empty if the name is right beside it."
    - "Use the title each person chooses."
words:
  - { good: "Director, Demography", bad: "Dir. (DEMO)", why: "Write the job in full, so people outside the office understand it." }
tokens: [action, action-subtle, text-muted]
changes:
  - { date: 2027-01-01, text: "Left titles such as Dr. and Hon. out of the initials." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Put a few people on the home page

Show three or four at most, then link to a page with everyone.

## Treat photos the same way

Use the same shape, size and plain background for every person. If one photo is missing, use letters for that person until you have it.

```html
<PersonCard name="Omar Seidu" role="Deputy Government Statistician">
  <img slot="photo" src="omar-seidu.jpg" alt="" width="400" height="400">
</PersonCard>
```

## Keep it up to date

Change the page on the day someone starts or leaves. A wrong name makes people doubt the rest of the website.

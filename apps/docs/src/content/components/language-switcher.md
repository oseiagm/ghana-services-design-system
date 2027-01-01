---
title: Language switcher
group: Page
status: Draft
summary: "Lets people read the same page in another language."
also: "translate"
use:
  - "The whole page, and the pages it leads to, are translated by people."
avoid:
  - when: "Only a few pages are translated."
    instead: "Link to them from the page itself."
demos:
  - { id: main, title: "A list" }
  - { id: menu, title: "A list that opens" }
keyboard:
  - { key: "Tab", action: "Moves to each link, or to the button that opens the list" }
  - { key: "Enter", action: "Follows the link, or opens and closes the list" }
  - { key: "Escape", action: "Closes the list" }
access:
  built:
    - "Each language is marked, so screen readers can choose the right voice where they have one."
  you:
    - "Write each language's name in that language."
    - "Set the language of the page itself."
tokens: [action, text, focus, focus-band]
changes:
  - { date: 2027-01-01, text: "Added a list that opens, for a header or for many languages, and advice on translated websites." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Which one to use

Use the plain list when you have two or three languages and room for them. People see every choice at once.

Use `menu` for more languages, or at the top of a header, where space is tight. Put it at the end of the row, next to the dark mode button. The button shows a globe and the language of the page, so people can find it even if they cannot read the rest.

## Names, not flags

Write each language the way its speakers do. Flags stand for countries, not languages. The names in this example still need checking by speakers.

## Stay on the same page

Take people to the same page in the new language, not to the home page. Set `lang` on the page, so screen readers use the right voice.

## Translate whole tasks

Start with what people need most, such as how to apply, what it costs and where to get help. Then translate every page in that task. Hide the switcher on a page that has no translation. When you link to one, say so in the link, such as "Passeports (en anglais)".

## Keep facts in one place

Use the same fees, phone numbers and dates in every language, and translate only the words. Then a new fee cannot be right in one language and wrong in another.

## Translate the built-in words

[Header](/components/header/), [Footer](/components/footer/), [Cookie banner](/components/cookie-banner/), [Feedback](/components/feedback/), [Share](/components/share/) and [Contact details](/components/contact-details/) say some words themselves, such as "Menu" and "Follow us". Give them yours with `words`. Leave out the ones you do not need to change.

```jsx
<Footer words={{ phone: 'Téléphone :', follow: 'Suivez-nous' }} />
```

Skip link, Breadcrumbs, On this page and Search have their own setting for this. Other components still speak English in places, so read each translated page from top to bottom.

The [Ministry of Foreign Affairs example](/examples/foreign-affairs/fr/) shows all of this in French, Arabic, Portuguese and Spanish.

## Arabic and other right-to-left languages

Set `lang="ar"` and `dir="rtl"` on the `html` element. The whole page then turns round, with arrows pointing the other way. Phone numbers, emails and code keep their own order. Put `<bdi>` around an amount or a date if it comes out in the wrong order.

## Do not rely on machine translation

A mistake about a fee or a deadline can cost someone. Have a speaker check every page.

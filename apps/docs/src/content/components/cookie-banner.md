---
title: Cookie banner
group: Page
status: Draft
summary: "Asks people if you can use cookies that the service does not need."
also: "consent"
use:
  - "You want to use cookies the service does not need, such as ones that count visits."
avoid:
  - when: "You only use cookies the service needs, such as one that keeps people signed in."
    instead: "Leave the banner out, and list them on a cookies page."
demos:
  - { id: main, title: "Cookie banner" }
keyboard:
  - { key: "Tab", action: "Moves to each button and link" }
  - { key: "Enter or Space", action: "Saves the choice, closes the banner and moves to the main content" }
access:
  built:
    - "It comes near the start of the page and does not cover anything."
    - "Accept and reject are equally easy to see and press."
    - "Screen readers hear the choice when the banner closes."
  you:
    - "Keep the page usable while the banner shows."
tokens: [surface, text, border-control, action, on-action, focus, focus-band]
changes:
  - { date: 2027-01-01, text: "The banner can now show before the page is drawn, so the page does not jump." }
  - { date: 2027-01-01, text: "You can now change its built-in words with words, for a page in another language." }
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Check if you need one

The best cookie banner is none. If you do not need to track people, do not ask them.

## Make it a fair choice

Accept and reject look the same and take one press each. That press also closes the banner, and it does not come back for six months. Then ask again, because people change their minds. Do not hide "reject" behind settings, and do not treat scrolling as a yes.

## Wait for a yes

Set no extra cookies until someone accepts. The banner only records the answer. Your code must act on it:

```js
import { cookieChoice } from '@gsds/core';

if (cookieChoice() === 'yes') startCounting();
document.addEventListener('gs:cookies', (event) => {
  if (event.detail.choice === 'yes') startCounting();
  else stopCountingAndDeleteCookies();
});
```

## Where it goes

Put it at the top of the page, after the skip link and before the header. It pushes the page down and does not cover it, so people can keep reading.

## Stop the page from jumping

The banner shows once your scripts have loaded. On a slow phone that can push the page down while someone is reading. To show it from the start, put this small script in the `head`:

```html
<script>
  if (document.cookie.indexOf('gs-cookies=') < 0) document.documentElement.dataset.gsAsk = '';
</script>
```

If you gave the cookie your own `name`, use that name here too. If your website has a content security policy, allow this script with its hash.

## Give people a cookies page

List every cookie, what it does and how long it lasts, and let people change their answer there. The [NITA example](../../examples/nita/cookies/) has one that works.

Many cookies hold personal data, which is covered by the Data Protection Act, 2012 (Act 843). If you are not sure what applies to you, ask the Data Protection Commission.

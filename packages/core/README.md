# @gsds/core

The CSS, optional JavaScript and checks for Ghanaian formats behind the Ghana Services Design System.

```js
import '@gsds/core/gs.min.css'; // Colours, font and every component, in one file
import { enhance } from '@gsds/core';
import { parsePhone } from '@gsds/core/ghana';

enhance(); // Adds the extras to HTML pages. Leave it out in React.
parsePhone('+233 24 000 0000'); // { ok: true, value: '+233240000000', display: '024 000 0000' }
```

The checks look at the shape only. They cannot tell you that a number exists or belongs to someone.

[See the website](https://gsds.oseiagm.com). This is an independent proposal. It is not run or endorsed by the Government of Ghana.

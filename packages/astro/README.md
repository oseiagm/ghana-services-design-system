# @gsds/astro

Astro components for the Ghana Services Design System. They write plain HTML and send no JavaScript of their own.

```sh
npm install @gsds/astro @gsds/core
```

```astro
---
import '@gsds/core/gs.min.css';
import { Button, TextInput } from '@gsds/astro';
---
<TextInput id="phone" label="Phone number" type="tel" autocomplete="tel" />
<Button type="submit">Continue</Button>
<script>import { enhance } from '@gsds/core'; enhance();</script>
```

[See the website](https://gsds.oseiagm.com). This is an independent proposal. It is not run or endorsed by the Government of Ghana.

# @ghana-services/astro

Astro components for the Ghana Services Design System. They write plain HTML and send no JavaScript of their own.

```sh
npm install @ghana-services/astro @ghana-services/core
```

```astro
---
import '@ghana-services/core/gs.min.css';
import { Button, TextInput } from '@ghana-services/astro';
---
<TextInput id="phone" label="Phone number" type="tel" autocomplete="tel" />
<Button type="submit">Continue</Button>
<script>import { enhance } from '@ghana-services/core'; enhance();</script>
```

[See the website](https://gsds.oseiagm.com). This is an independent proposal. It is not run or endorsed by the Government of Ghana.

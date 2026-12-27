# @ghana-services/react

React components for the Ghana Services Design System, for React 19 or later. They work with server rendering and Next.js.

```sh
npm install @ghana-services/react @ghana-services/core
```

```tsx
import '@ghana-services/core/gs.min.css';
import { Button, TextInput } from '@ghana-services/react';

<TextInput id="phone" label="Phone number" type="tel" autoComplete="tel" />
<Button type="submit">Continue</Button>
```

Do not call `enhance()` from the core package. These components do that work themselves. [Read the guide](https://gsds.oseiagm.com/get-started/react/).

[See the website](https://gsds.oseiagm.com). This is an independent proposal. It is not run or endorsed by the Government of Ghana.

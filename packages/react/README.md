# @gsds/react

React components for the Ghana Services Design System, for React 19 or later. They work with server rendering and Next.js.

```sh
npm install @gsds/react @gsds/core
```

```tsx
import '@gsds/core/gs.min.css';
import { Button, TextInput } from '@gsds/react';

<TextInput id="phone" label="Phone number" type="tel" autoComplete="tel" />
<Button type="submit">Continue</Button>
```

Do not call `enhance()` from the core package. These components do that work themselves. [Read the guide](https://gsds.oseiagm.com/get-started/react/).

[See the website](https://gsds.oseiagm.com). This is an independent proposal. It is not run or endorsed by the Government of Ghana.

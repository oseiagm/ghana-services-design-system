import { Button, Callout } from '@gsds/react';

export default function Example() {
  return (
    <Callout title="Not sure which business type to choose?">
      <p>Compare them, and see which one suits you.</p>
      <Button variant="secondary" href="#check">Compare business types</Button>
    </Callout>
  );
}

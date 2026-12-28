import { Button, Callout } from '@gsds/react';

export default function Example() {
  return (
    <Callout title="Not sure which permit you need?">
      <p>Answer three questions and we will tell you.</p>
      <Button variant="secondary" href="#check">Check which permit</Button>
    </Callout>
  );
}

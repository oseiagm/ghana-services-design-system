import { Button, Notice } from '@ghana-services/react';

export default function Example() {
  return (
    <div className="gs-stack">
      <Notice kind="success" title="Application sent"><p>Your reference is <strong>SP-0000-0000</strong></p></Notice>
      <p>We sent the reference to 024 000 0000 by text message.</p>
      <h3>What happens next</h3>
      <p>We will check your application within 15 working days and text you the result. You do not need to visit an office.</p>
      <p>If you have not heard from us by then, <a href="#contact">contact us</a> with your reference.</p>
      <Button variant="secondary" icon="download">Download a copy</Button>
    </div>
  );
}

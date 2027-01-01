import { Media } from '@gsds/react';

export default function Example() {
  return (
    <Media caption="How to renew your driver's licence. 1 minute, 6 MB." transcript={
      <>
        <p>To renew, you need your licence and your Ghana Card.</p>
        <p>First, fill in the form online and get your invoice.</p>
      </>
    }>
      <video controls preload="none" aria-label="How to renew your driver's licence"></video>
    </Media>
  );
}

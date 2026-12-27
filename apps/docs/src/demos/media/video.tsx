import { Media } from '@ghana-services/react';

export default function Example() {
  return (
    <Media caption="How to apply for a market stall permit. 1 minute, 6 MB." transcript={
      <>
        <p>To apply, you need your phone and your digital address.</p>
        <p>First, open the permits page and press Apply.</p>
      </>
    }>
      <video controls preload="none" aria-label="How to apply for a market stall permit"></video>
    </Media>
  );
}

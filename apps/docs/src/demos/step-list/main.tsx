import { StepList } from '@gsds/react';

export default function Example() {
  return (
    <StepList>
      <li><h3>Fill in the form online</h3><p>You get an invoice at the end.</p></li>
      <li><h3>Pay the fee</h3><p>Take your licence to any DVLA office, and pay there.</p></li>
      <li><h3>Have an eye test</h3><p>Then you get a renewal sticker on your licence.</p></li>
    </StepList>
  );
}

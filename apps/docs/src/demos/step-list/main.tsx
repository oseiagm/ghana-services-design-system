import { StepList } from '@ghana-services/react';

export default function Example() {
  return (
    <StepList>
      <li><h3>Apply online</h3><p>It takes about 5 minutes. You need your phone.</p></li>
      <li><h3>Pay the fee</h3><p>Pay GH₵ 120.00 by mobile money or at a bank.</p></li>
      <li><h3>Collect your permit</h3><p>We text you when it is ready, within 15 working days.</p></li>
    </StepList>
  );
}

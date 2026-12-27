import { Radios } from '@ghana-services/react';

export default function Example() {
  return (
    <Radios id="get-permit" legend="How do you want to get your permit?" boxed options={[
      { value: 'phone', label: 'On my phone', hint: 'We text you a link. It is free.' },
      { value: 'office', label: 'At an office', hint: 'Bring your Ghana Card. Ready in 3 days.' },
    ]} />
  );
}

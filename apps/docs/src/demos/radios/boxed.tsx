import { Radios } from '@gsds/react';

export default function Example() {
  return (
    <Radios id="get-certificate" legend="How do you want to get your certificate?" boxed options={[
      { value: 'phone', label: 'On my phone', hint: 'We text you a link. It is free.' },
      { value: 'office', label: 'At an office', hint: 'Bring your Ghana Card. Ready in 3 days.' },
    ]} />
  );
}

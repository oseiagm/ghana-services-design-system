import { Checkboxes } from '@ghana-services/react';

export default function Example() {
  return (
    <Checkboxes id="contact" legend="How can we contact you?" error="Choose at least one way to contact you" options={[
      { value: 'sms', label: 'Text message' },
      { value: 'email', label: 'Email', hint: 'We only write about this application' },
    ]} />
  );
}

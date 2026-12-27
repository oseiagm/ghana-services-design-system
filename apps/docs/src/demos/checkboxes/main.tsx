import { Checkboxes } from '@ghana-services/react';

export default function Example() {
  return (
    <Checkboxes id="documents" legend="Which documents do you have?" hint="Choose all that apply" options={[
      { value: 'card', label: 'Ghana Card' },
      { value: 'passport', label: 'Passport' },
      { value: 'birth', label: 'Birth certificate' },
    ]} />
  );
}

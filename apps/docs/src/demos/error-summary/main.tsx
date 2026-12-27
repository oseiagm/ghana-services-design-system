import { ErrorSummary, TextInput } from '@ghana-services/react';

export default function Example() {
  return (
    <>
      <ErrorSummary errors={[
        { text: 'Enter your full name', href: '#applicant' },
        { text: 'Enter your phone number', href: '#mobile' },
      ]} />
      <br />
      <TextInput id="applicant" label="Full name" error="Enter your full name" />
      <br />
      <TextInput id="mobile" label="Phone number" type="tel" error="Enter your phone number" />
    </>
  );
}

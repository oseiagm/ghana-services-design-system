import { TextInput } from '@ghana-services/react';

export default function Example() {
  return (
    <TextInput id="email" label="Email address" type="email" defaultValue="ama.example.com" error="Enter an email address in the right format, such as name@example.com" autoComplete="email" />
  );
}

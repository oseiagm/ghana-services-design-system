import { TextInput } from '@ghana-services/react';

export default function Example() {
  return (
    <TextInput id="phone-number" label="Phone number" hint="We will text you about this application. For example, 024 000 0000" type="tel" autoComplete="tel" width="medium" />
  );
}

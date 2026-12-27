import { PasswordInput } from '@ghana-services/react';

export default function Example() {
  return (
    <PasswordInput id="new-password" label="Make a password" hint="Three random words work well." minLength={12} autoComplete="new-password" />
  );
}

import { TextInput } from '@gsds/react';

export default function Example() {
  return (
    <TextInput id="card-number" label="Ghana Card number" hint="It is on the front of your card and starts with 3 letters. For example, GHA-000000000-0" width="medium" code autoComplete="off" autoCapitalize="characters" spellCheck={false} />
  );
}

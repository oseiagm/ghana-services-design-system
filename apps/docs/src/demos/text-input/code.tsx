import { TextInput } from '@ghana-services/react';

export default function Example() {
  return (
    <TextInput id="reference" label="Application reference" hint="It is on your receipt" width="medium" code spellCheck={false} autoCapitalize="characters" autoComplete="off" />
  );
}

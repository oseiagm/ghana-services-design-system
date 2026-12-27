import { TextInput } from '@ghana-services/react';

export default function Example() {
  return (
    <>
      <TextInput id="digital-address" label="Digital address" hint="For example, GA-000-0000" width="medium" code autoCapitalize="characters" autoComplete="off" spellCheck={false} />
      <p><a href="#describe">I do not know my digital address</a></p>
    </>
  );
}

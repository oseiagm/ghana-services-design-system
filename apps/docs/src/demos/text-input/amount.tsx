import { TextInput } from '@gsds/react';

export default function Example() {
  return <TextInput id="amount" label="Amount in cedis" prefix="GH₵" inputMode="decimal" />;
}

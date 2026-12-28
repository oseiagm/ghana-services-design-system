import { Checkboxes } from '@gsds/react';

export default function Example() {
  return (
    <Checkboxes id="declaration" legend="Declaration" options={[{ value: 'yes', label: 'The information I have given is true' }]} />
  );
}

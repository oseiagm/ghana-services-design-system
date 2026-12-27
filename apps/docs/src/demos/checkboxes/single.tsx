import { Checkboxes } from '@ghana-services/react';

export default function Example() {
  return (
    <Checkboxes id="declaration" legend="Declaration" options={[{ value: 'yes', label: 'The information I have given is true' }]} />
  );
}

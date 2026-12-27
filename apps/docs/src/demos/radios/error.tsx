import { Radios } from '@ghana-services/react';

export default function Example() {
  return (
    <Radios id="citizen" legend="Are you a citizen of Ghana?" error="Choose yes if you are a citizen of Ghana" options={[{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }]} />
  );
}

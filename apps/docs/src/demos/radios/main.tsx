import { Radios } from '@ghana-services/react';

export default function Example() {
  return (
    <Radios id="for-whom" legend="Who is this application for?" options={[
      { value: 'me', label: 'Me' },
      { value: 'child', label: 'My child' },
      { value: 'other', label: 'Someone else' },
    ]} />
  );
}

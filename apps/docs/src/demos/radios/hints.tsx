import { Radios } from '@ghana-services/react';

export default function Example() {
  return (
    <Radios id="speed" legend="How fast do you need it?" options={[
      { value: 'standard', label: 'Standard', hint: 'Ready in 15 working days' },
      { value: 'express', label: 'Express', hint: 'Ready in 3 working days. Costs more.' },
      { value: 'unsure', label: 'I am not sure', or: true },
    ]} />
  );
}

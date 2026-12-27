import { Select } from '@ghana-services/react';

export default function Example() {
  return (
    <Select id="office" label="Collection office" options={['Accra', 'Kumasi', 'Tamale']} error="Choose a collection office" />
  );
}

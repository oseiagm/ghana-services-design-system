import { Filters } from '@gsds/react';

export default function Example() {
  return (
    <Filters id="topic" legend="Topic" defaultValue={['licences']} options={[
      { value: 'licences', label: 'Licences' },
      { value: 'vehicles', label: 'Vehicles' },
      { value: 'offices', label: 'Offices' },
      { value: 'fees', label: 'Fees' },
    ]} />
  );
}

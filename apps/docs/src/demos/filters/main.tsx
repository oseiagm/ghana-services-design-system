import { Filters } from '@ghana-services/react';

export default function Example() {
  return (
    <Filters id="topic" legend="Topic" defaultValue={['permits']} options={[
      { value: 'permits', label: 'Permits' },
      { value: 'markets', label: 'Markets' },
      { value: 'events', label: 'Events' },
      { value: 'fees', label: 'Fees' },
    ]} />
  );
}

import { Autocomplete } from '@ghana-services/react';

export default function Example() {
  return (
    <Autocomplete id="region" label="Region" hint="Start typing, for example Volta" options={['Ahafo', 'Ashanti', 'Bono', 'Bono East', 'Central', 'Eastern', 'Greater Accra', 'North East', 'Northern', 'Oti', 'Savannah', 'Upper East', 'Upper West', 'Volta', 'Western', 'Western North']} />
  );
}

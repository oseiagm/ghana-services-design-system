import { Select } from '@ghana-services/react';

const regions = ['Ahafo', 'Ashanti', 'Bono', 'Bono East', 'Central', 'Eastern', 'Greater Accra', 'North East', 'Northern', 'Oti', 'Savannah', 'Upper East', 'Upper West', 'Volta', 'Western', 'Western North'];

export default function Example() {
  return <Select id="home-region" label="Region" options={regions} />;
}

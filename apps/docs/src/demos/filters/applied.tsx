import { AppliedFilters } from '@gsds/react';

export default function Example() {
  return (
    <AppliedFilters clearHref="#all" filters={[
      { label: 'Licences', href: '#without-licences' },
      { label: 'Volta', href: '#without-volta' },
    ]} />
  );
}

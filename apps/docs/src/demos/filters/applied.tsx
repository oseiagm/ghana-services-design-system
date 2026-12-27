import { AppliedFilters } from '@ghana-services/react';

export default function Example() {
  return (
    <AppliedFilters clearHref="#all" filters={[
      { label: 'Permits', href: '#without-permits' },
      { label: 'Volta', href: '#without-volta' },
    ]} />
  );
}

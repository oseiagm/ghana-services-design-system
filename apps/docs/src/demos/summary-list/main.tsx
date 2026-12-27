import { SummaryList } from '@ghana-services/react';

export default function Example() {
  return (
    <SummaryList rows={[
      { label: 'Full name', value: 'Ama Example', change: '#name' },
      { label: 'Phone number', value: '024 000 0000', change: '#phone' },
      { label: 'Digital address', value: 'GA-000-0000', change: '#address' },
    ]} />
  );
}

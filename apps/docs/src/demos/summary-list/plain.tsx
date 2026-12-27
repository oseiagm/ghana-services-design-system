import { SummaryList } from '@ghana-services/react';

export default function Example() {
  return (
    <SummaryList rows={[
      { label: 'Reference', value: 'SP-0000-0000' },
      { label: 'Sent', value: '27 March 2027' },
    ]} />
  );
}

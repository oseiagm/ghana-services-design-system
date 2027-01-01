import { Table } from '@gsds/react';

export default function Example() {
  return (
    <Table id="fees" caption="Roadworthy certificate fees" columns={[{ label: 'Vehicle' }, { label: 'Use' }, { label: 'Fee (GH₵)', number: true }]} rows={[
      ['Up to 2000cc', 'Private', '140.00'],
      ['Up to 2000cc', 'Commercial', '83.00'],
      ['Bus or coach', 'Private', '171.00'],
    ]} />
  );
}

import { Table } from '@ghana-services/react';

export default function Example() {
  return (
    <Table id="fees" caption="Permit fees" columns={[{ label: 'Permit' }, { label: 'Lasts' }, { label: 'Fee (GH₵)', number: true }]} rows={[
      ['Market stall', '1 year', '120.00'],
      ['Street vendor', '6 months', '45.50'],
      ['Event', '7 days', '1,050.00'],
    ]} />
  );
}

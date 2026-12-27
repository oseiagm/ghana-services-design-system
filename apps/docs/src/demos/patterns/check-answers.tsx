import { Button, Checkboxes, SummaryList } from '@ghana-services/react';

export default function Example() {
  return (
    <form className="gs-stack" action="#send">
      <h2>Check your answers</h2>
      <SummaryList rows={[
        { label: 'Full name', value: 'Ama Example', change: '#name' },
        { label: 'Phone number', value: '024 000 0000', change: '#phone' },
        { label: 'Where you will trade', value: 'Sample Market, stall 12', change: '#place', changeLabel: 'where you will trade' },
      ]} />
      <Checkboxes id="true" legend="Declaration" options={[{ value: 'yes', label: 'The information I have given is true' }]} />
      <Button type="submit">Send application</Button>
    </form>
  );
}

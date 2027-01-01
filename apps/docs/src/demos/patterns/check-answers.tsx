import { Button, Checkboxes, SummaryList } from '@gsds/react';

export default function Example() {
  return (
    <form className="gs-stack" action="#send">
      <h2>Check your answers</h2>
      <SummaryList rows={[
        { label: 'Full name', value: 'Ama Mensah', change: '#name' },
        { label: 'Phone number', value: '024 000 0000', change: '#phone' },
        { label: 'Name of your business', value: 'Mensah Trading', change: '#business', changeLabel: 'name of your business' },
      ]} />
      <Checkboxes id="true" legend="Declaration" options={[{ value: 'yes', label: 'The information I have given is true' }]} />
      <Button type="submit">Send application</Button>
    </form>
  );
}

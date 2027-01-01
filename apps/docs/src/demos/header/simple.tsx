import { Header } from '@gsds/react';

export default function Example() {
  return (
    <Header name="Driver and Vehicle Licensing Authority" label="Simple header example" href="#home" links={[
      { label: 'Drivers', href: '#drivers', current: true },
      { label: 'Vehicles', href: '#vehicles' },
      { label: 'Fees', href: '#fees' },
      { label: 'Contact', href: '#contact' },
    ]} />
  );
}

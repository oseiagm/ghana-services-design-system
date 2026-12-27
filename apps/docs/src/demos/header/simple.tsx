import { Header } from '@ghana-services/react';

export default function Example() {
  return (
    <Header name="Sample Permits Office" label="Simple header example" href="#home" links={[
      { label: 'Apply', href: '#apply', current: true },
      { label: 'Renew', href: '#renew' },
      { label: 'Fees', href: '#fees' },
      { label: 'Contact', href: '#contact' },
    ]} />
  );
}

import { Footer } from '@gsds/react';

export default function Example() {
  return (
    <Footer columns={[
      { title: 'Services', links: [{ label: 'Renew your licence', href: '#renew' }, { label: 'Pay a fee', href: '#pay' }] },
      { title: 'Help', links: [{ label: 'Contact us', href: '#contact' }, { label: 'Accessibility', href: '#accessibility' }, { label: 'Privacy', href: '#privacy' }] },
    ]}>Run by the Driver and Vehicle Licensing Authority</Footer>
  );
}

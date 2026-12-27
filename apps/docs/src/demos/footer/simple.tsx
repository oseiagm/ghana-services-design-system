import { Footer } from '@ghana-services/react';

export default function Example() {
  return (
    <Footer columns={[
      { title: 'Services', links: [{ label: 'Apply for a permit', href: '#apply' }, { label: 'Pay a fee', href: '#pay' }] },
      { title: 'Help', links: [{ label: 'Contact us', href: '#contact' }, { label: 'Accessibility', href: '#accessibility' }, { label: 'Privacy', href: '#privacy' }] },
    ]}>Run by the Sample Permits Office</Footer>
  );
}

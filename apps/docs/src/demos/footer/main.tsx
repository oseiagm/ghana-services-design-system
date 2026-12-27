import { Footer } from '@ghana-services/react';

export default function Example() {
  return (
    <Footer name="Ministry of Examples" parent="Republic of Ghana"
      mark={<img src="/coat-of-arms.svg" alt="" width="84" height="72" />}
      contact={{ address: 'Sample House, Example Street, Accra', phone: '030 000 0000', email: 'help@example.com', hours: 'Monday to Friday, 8am to 4:30pm' }}
      social={[{ label: 'Facebook', href: '#facebook' }, { label: 'X', href: '#x' }, { label: 'YouTube', href: '#youtube' }]}
      columns={[
        { title: 'Services', links: [{ label: 'Apply for a permit', href: '#apply' }, { label: 'Pay a fee', href: '#pay' }, { label: 'Find an office', href: '#office' }] },
        { title: 'About us', links: [{ label: 'Our leaders', href: '#leaders' }, { label: 'Departments', href: '#departments' }, { label: 'Careers', href: '#careers' }] },
        { title: 'Resources', links: [{ label: 'Documents', href: '#documents' }, { label: 'News', href: '#news' }, { label: 'Right to information', href: '#rti' }] },
      ]}
      legal={[{ label: 'Accessibility', href: '#accessibility' }, { label: 'Privacy', href: '#privacy' }, { label: 'Cookies', href: '#cookies' }]}>
      <p>Run by the Ministry of Examples</p>
    </Footer>
  );
}

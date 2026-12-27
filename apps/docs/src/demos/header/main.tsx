import { Header } from '@ghana-services/react';

export default function Example() {
  return (
    <Header tone="white" name="Ministry of Examples" parent="Republic of Ghana" label="Header example" href="#home"
      logo={<img src="/coat-of-arms.svg" alt="" width="84" height="72" />}
      search={{ action: '#search' }}
      quick={[{ label: 'Offices', href: '#offices' }, { label: 'Careers', href: '#jobs' }, { label: 'Report a problem', href: '#report' }]}
      links={[
        { label: 'About', href: '#about', links: [{ label: 'Our leaders', href: '#leaders' }, { label: 'Departments', href: '#departments' }, { label: 'Careers', href: '#careers' }] },
        { label: 'Services', href: '#services', current: true, links: [{ label: 'Permits', href: '#permits' }, { label: 'Fees', href: '#fees' }] },
        { label: 'Documents', href: '#documents' },
        { label: 'News', href: '#news' },
        { label: 'Contact', href: '#contact' },
      ]} />
  );
}

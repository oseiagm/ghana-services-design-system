import { Header } from '@gsds/react';

export default function Example() {
  return (
    <Header tone="white" name="Ministry of Finance" parent="Republic of Ghana" label="Header example" href="#home"
      logo={<img src="/coat-of-arms.svg" alt="" width="84" height="72" />}
      search={{ action: '#search' }}
      quick={[{ label: 'Right to information', href: '#rti' }, { label: 'Careers', href: '#jobs' }, { label: 'Report a problem', href: '#report' }]}
      links={[
        { label: 'About', href: '#about', links: [{ label: 'Our leaders', href: '#leaders' }, { label: 'Divisions', href: '#divisions' }, { label: 'Careers', href: '#careers' }] },
        { label: 'The budget', href: '#budget', current: true, links: [{ label: 'Budget statements', href: '#statements' }, { label: "Citizens' budget", href: '#citizens' }] },
        { label: 'Documents', href: '#documents' },
        { label: 'News', href: '#news' },
        { label: 'Contact', href: '#contact' },
      ]} />
  );
}

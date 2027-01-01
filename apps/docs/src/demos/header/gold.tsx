import { Header } from '@gsds/react';

export default function Example() {
  return (
    <Header tone="gold" name="Ministry of the Interior" parent="Republic of Ghana" label="Gold header example" href="#home"
      logo={<img src="/coat-of-arms.svg" alt="" width="84" height="72" />}
      links={[
        { label: 'About', href: '#about', links: [{ label: 'Our leaders', href: '#leaders' }, { label: 'Agencies', href: '#agencies' }, { label: 'Careers', href: '#careers' }] },
        { label: 'Services', href: '#services', current: true, links: [{ label: 'Citizenship', href: '#citizenship' }, { label: 'Work and residence', href: '#residence' }] },
        { label: 'Documents', href: '#documents' },
        { label: 'News', href: '#news' },
        { label: 'Contact', href: '#contact' },
      ]} />
  );
}

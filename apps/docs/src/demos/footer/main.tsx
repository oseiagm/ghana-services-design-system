import { Footer } from '@gsds/react';

export default function Example() {
  return (
    <Footer name="Ministry of Finance" parent="Republic of Ghana"
      mark={<img src="/coat-of-arms.svg" alt="" width="84" height="72" />}
      contact={{ address: 'Tumu Avenue, Kanda, Accra', digitalAddress: 'GV-002-6511', phone: '0302 747 197', email: 'info@mofep.gov.gh' }}
      social={[{ label: 'Facebook', href: '#facebook' }, { label: 'X', href: '#x' }, { label: 'YouTube', href: '#youtube' }]}
      columns={[
        { title: 'The budget', links: [{ label: 'Budget statements', href: '#budget' }, { label: "Citizens' budget", href: '#citizens' }, { label: 'Public debt', href: '#debt' }] },
        { title: 'About us', links: [{ label: 'Our leaders', href: '#leaders' }, { label: 'Divisions', href: '#divisions' }, { label: 'Careers', href: '#careers' }] },
        { title: 'Resources', links: [{ label: 'Documents', href: '#documents' }, { label: 'News', href: '#news' }, { label: 'Right to information', href: '#rti' }] },
      ]}
      legal={[{ label: 'Accessibility', href: '#accessibility' }, { label: 'Privacy', href: '#privacy' }, { label: 'Cookies', href: '#cookies' }]}>
    </Footer>
  );
}

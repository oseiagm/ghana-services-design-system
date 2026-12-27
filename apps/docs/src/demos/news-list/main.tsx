import { NewsList } from '@ghana-services/react';

export default function Example() {
  return (
    <NewsList items={[
      { title: 'Permit fees change on 1 April', href: '#fees', date: '2027-03-08', kind: 'Notice', text: 'A shop permit will cost GH₵ 120.00. Fees for market stalls stay the same.' },
      { title: 'Our Tamale office has moved', href: '#tamale', date: '2027-02-22', kind: 'News', text: 'The new office is open Monday to Friday, 8am to 5pm.' },
      { title: 'Permits approved in 2026', href: '#report', date: '2027-01-29', kind: 'Report' },
    ]} />
  );
}

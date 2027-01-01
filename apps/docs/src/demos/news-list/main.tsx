import { NewsList } from '@gsds/react';

export default function Example() {
  return (
    <NewsList items={[
      { title: 'The economy grew by 6.9%', href: '#growth', date: '2026-12-09', kind: 'Release', text: 'Services grew fastest, at 9.0%. The figures cover July to September 2026.' },
      { title: 'Prices rose by 5.4% in the year to November', href: '#prices', date: '2026-12-02', kind: 'Release', text: 'Food prices rose by 2.6%. Everything else rose by 7.8%.' },
      { title: 'How towns and cities are growing', href: '#towns', date: '2026-10-28', kind: 'News' },
    ]} />
  );
}

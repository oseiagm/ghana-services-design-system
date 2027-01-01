import { NavigationList } from '@gsds/react';

export default function Example() {
  return (
    <NavigationList
      items={[
        { title: 'I have never had a card', href: '#first', text: 'For anyone of 15 or older', value: 'Free', valueText: 'or GH₵ 30.00 from age 25' },
        { title: 'My card is lost, stolen or damaged', href: '#lost', text: 'Go to the police first', value: 'GH₵ 200.00' },
        { title: 'I live in another country', href: '#abroad', text: 'Start online', value: 'US$ 55.00', valueText: 'or more, by country' },
      ]}
    />
  );
}

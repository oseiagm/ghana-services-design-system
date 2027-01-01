import { NavigationList } from '@gsds/react';

export default function Example() {
  return (
    <NavigationList
      items={[
        { title: 'Pay a fee', href: '#pay', text: 'By card, mobile money or at a bank', icon: 'phone' },
        { title: 'Check an application', href: '#check', text: 'See how far it has got', icon: 'search' },
        { title: 'Find a form', href: '#forms', text: 'Download or print the form you need', icon: 'document' },
      ]}
    />
  );
}

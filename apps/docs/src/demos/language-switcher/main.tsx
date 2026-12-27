import { LanguageSwitcher } from '@ghana-services/react';

export default function Example() {
  return (
    <LanguageSwitcher languages={[
      { code: 'en', name: 'English', href: '#en', current: true },
      { code: 'tw', name: 'Twi', href: '#tw' },
      { code: 'ee', name: 'Eʋegbe', href: '#ee' },
      { code: 'gaa', name: 'Gã', href: '#gaa' },
    ]} />
  );
}

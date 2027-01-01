import { LanguageSwitcher } from '@gsds/react';

export default function Example() {
  return (
    <LanguageSwitcher menu label="Language menu" languages={[
      { code: 'en', name: 'English', href: '#menu-en', current: true },
      { code: 'fr', name: 'Français', href: '#menu-fr' },
      { code: 'tw', name: 'Twi', href: '#menu-tw' },
      { code: 'ee', name: 'Eʋegbe', href: '#menu-ee' },
      { code: 'gaa', name: 'Gã', href: '#menu-gaa' },
    ]} />
  );
}

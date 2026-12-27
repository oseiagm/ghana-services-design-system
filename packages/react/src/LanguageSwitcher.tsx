export interface LanguageSwitcherProps {
  label?: string;
  /** code is the language tag, such as en, tw, ee, gaa or dag. name is what speakers call it. */
  languages: { code: string; name: string; href: string; current?: boolean }[];
}
export function LanguageSwitcher({ languages, label = 'Language' }: LanguageSwitcherProps) {
  return <nav className="gs-languages" aria-label={label}>
    <ul>{languages.map((l) => <li key={l.code}><a href={l.href} lang={l.code} hrefLang={l.code} aria-current={l.current ? 'true' : undefined}>{l.name}</a></li>)}</ul>
  </nav>;
}

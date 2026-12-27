import { Button } from './Button.js';
import { Icon } from './Icon.js';
import { Menu } from './Menu.js';
import { postTo, type FormAction } from './util.js';
export interface AccountMenuProps { name: string; links: { label: string; href: string }[]; /** Where the sign out form is sent, or a function that signs people out. */ signOut: Exclude<FormAction, undefined>; label?: string }
export function AccountMenu({ name, links, signOut, label = 'My account' }: AccountMenuProps) {
  return <Menu className="gs-account" summary={<><Icon name="user" />{label}<Icon name="chevron-down" /></>}>
    <div><p>Signed in as <strong>{name}</strong></p>
      <ul>{links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>
      <form {...postTo(signOut)}><Button type="submit" variant="secondary" full>Sign out</Button></form>
    </div>
  </Menu>;
}

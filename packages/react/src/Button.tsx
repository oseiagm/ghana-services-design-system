import type { ComponentProps, Ref } from 'react';
import { Icon, type IconName } from './Icon.js';
import { cx } from './util.js';
export interface ButtonProps extends Omit<ComponentProps<'button'>, 'ref'>, Pick<ComponentProps<'a'>, 'target' | 'rel' | 'download'> {
  variant?: 'primary' | 'secondary' | 'tonal' | 'quiet' | 'danger';
  size?: 'default' | 'large';
  /** Makes it a link that looks like a button. Use only to go to another page. */
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  icon?: IconName;
  iconEnd?: IconName;
  full?: boolean;
  /** Shows that the button has been pressed. Pressing it again does nothing. */
  loading?: boolean;
  disabled?: boolean;
  /** With commandfor, opens or closes a dialog: "show-modal" or "close". */
  command?: string;
  /** The id of the dialog. */
  commandfor?: string;
  ref?: Ref<HTMLButtonElement> | Ref<HTMLAnchorElement>;
}
export function Button({ variant = 'primary', size = 'default', href, type = 'button', icon, iconEnd, full, loading, disabled, className, children, onClick, ...rest }: ButtonProps) {
  const Tag = (href ? 'a' : 'button') as 'button';
  const inactive = loading || disabled;
  // An inactive button keeps its place for the keyboard, but does not send a form or call onClick.
  const link = href ? { href } : { type: inactive ? 'button' as const : type };
  return <Tag className={cx('gs-button', variant !== 'primary' && `gs-button--${variant}`, size === 'large' && 'gs-button--large', full && 'gs-button--full', className)} {...link} aria-disabled={inactive ? 'true' : undefined} onClick={inactive ? undefined : onClick} {...rest as object}>{loading && <span className="gs-button__spinner" aria-hidden="true"></span>}{icon && <Icon name={icon} />}{children}{iconEnd && <Icon name={iconEnd} />}</Tag>;
}

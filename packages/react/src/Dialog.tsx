'use client';
import { useEffect, type ComponentProps, type ReactNode } from 'react';
import { cx } from './util.js';
export interface DialogProps extends Omit<ComponentProps<'dialog'>, 'open'> { id: string; title: string; /** The buttons at the bottom. */ actions?: ReactNode }
/** Opens from any button with command="show-modal" and commandfor set to its id. Or give it a ref and call showModal(). */
export function Dialog({ id, title, actions, className, children, ...rest }: DialogProps) {
  useEffect(() => {
    const press = (event: MouseEvent) => {
      const button = (event.target as Element).closest?.<HTMLButtonElement>('button[command][commandfor]');
      if (!button || button.getAttribute('commandfor') !== id || event.defaultPrevented) return;
      // Safari does not focus a clicked button, so without this it would not know where to return.
      button.focus();
      if ('commandForElement' in HTMLButtonElement.prototype) return;
      const dialog = document.getElementById(id) as HTMLDialogElement | null;
      if (button.getAttribute('command') !== 'show-modal') dialog?.close(button.value); else if (!dialog?.open) dialog?.showModal();
    };
    document.addEventListener('click', press);
    return () => document.removeEventListener('click', press);
  }, [id]);
  return <dialog className={cx('gs-dialog', className)} id={id} aria-labelledby={`${id}-title`} {...rest}>
    <div className="gs-dialog__body"><h2 id={`${id}-title`}>{title}</h2>{children}<div className="gs-button-group">{actions}</div></div>
  </dialog>;
}

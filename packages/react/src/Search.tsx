import type { ComponentProps, FormEventHandler } from 'react';
import { Button } from './Button.js';
import type { FormAction } from './util.js';
export interface SearchProps extends Omit<ComponentProps<'input'>, 'onSubmit'> {
  id: string; label: string;
  /** The page that shows the results, or a function that gets the search. */
  action?: Exclude<FormAction, undefined>;
  onSubmit?: FormEventHandler<HTMLFormElement>;
  name?: string; value?: string; defaultValue?: string;
}
export function Search({ id, label, action, onSubmit, name = 'q', ...rest }: SearchProps) {
  return <form className="gs-search" action={action} onSubmit={onSubmit} role="search" aria-label={label}>
    <label className="gs-label" htmlFor={id}>{label}</label>
    <div className="gs-search__row"><input className="gs-input" id={id} name={name} type="search" {...rest} /><Button type="submit" icon="search">Search</Button></div>
  </form>;
}

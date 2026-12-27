import type { ComponentProps } from 'react';
/** Joins class names, leaving out any that are off. */
export const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(' ') || undefined;
/** The ids of the hint, error and other text that describe a field. */
export const describe = (id: string, on: Record<string, unknown>) => Object.keys(on).filter((k) => on[k]).map((k) => `${id}-${k}`).join(' ') || undefined;
/** Where a form goes: an address, or a function that gets the answers. */
export type FormAction = ComponentProps<'form'>['action'];
/** React picks the method itself when the action is a function. */
export const postTo = (action: FormAction) => ({ action, method: typeof action === 'function' ? undefined : 'post' });
export type Level = 2 | 3 | 4;

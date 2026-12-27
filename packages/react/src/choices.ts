import type { ChangeEvent } from 'react';
/** The values of every ticked box in the same group. */
export const ticked = (event: ChangeEvent<HTMLInputElement>) => [...event.currentTarget.closest('fieldset')!.querySelectorAll<HTMLInputElement>('input:checked')].map((i) => i.value);
/** Lets the page hold the answer, or leaves it to the browser. */
export const choice = (value: string, chosen: string[] | undefined, start: string[] | undefined) => (chosen ? { checked: chosen.includes(value) } : { defaultChecked: start?.includes(value) });

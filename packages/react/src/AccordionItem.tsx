import type { ReactNode } from 'react';
export interface AccordionItemProps { title: string; open?: boolean; /** Give items the same name so only one can be open. */ name?: string; children?: ReactNode }
export function AccordionItem({ title, open, name, children }: AccordionItemProps) {
  return <details open={open} name={name}><summary>{title}</summary><div className="gs-accordion__body">{children}</div></details>;
}

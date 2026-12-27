import type { ReactNode } from 'react';
export function Accordion({ children }: { children?: ReactNode }) {
  return <div className="gs-accordion">{children}</div>;
}

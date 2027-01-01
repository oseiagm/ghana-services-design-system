import type { ReactNode } from 'react';
/** Put a list item for each point inside: a heading, a line of text and, if you like, an icon first. */
export function KeyPoints({ children }: { children?: ReactNode }) {
  return <ul className="gs-points">{children}</ul>;
}

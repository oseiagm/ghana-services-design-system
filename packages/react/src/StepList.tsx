import type { ReactNode } from 'react';
/** Put a list item for each step inside. */
export function StepList({ children }: { children?: ReactNode }) {
  return <ol className="gs-step-list">{children}</ol>;
}

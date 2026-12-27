import type { ReactNode } from 'react';
import { Tag } from './Tag.js';
export interface PhaseBannerProps { phase?: string; children?: ReactNode }
export function PhaseBanner({ phase = 'Trial', children }: PhaseBannerProps) {
  return <div className="gs-phase-banner"><Tag kind="info">{phase}</Tag><p>{children}</p></div>;
}

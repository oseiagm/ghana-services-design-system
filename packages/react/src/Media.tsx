import type { ReactNode } from 'react';
import { Details } from './Details.js';
export interface MediaProps {
  caption?: string;
  /** Who made it, and its licence. */
  credit?: string;
  /** The words spoken in a video or recording. */
  transcript?: ReactNode;
  children?: ReactNode;
}
export function Media({ caption, credit, transcript, children }: MediaProps) {
  return <figure className="gs-media">
    {children}
    {(caption || credit) && <figcaption>{caption}{credit && <small>{credit}</small>}</figcaption>}
    {transcript && <Details summary="Read the transcript">{transcript}</Details>}
  </figure>;
}

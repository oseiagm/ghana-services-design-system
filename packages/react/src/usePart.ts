import { useEffect, useLayoutEffect, useRef, useSyncExternalStore } from 'react';
const never = () => () => {};
/** False in the HTML from the server, then true once React runs. Parts add their extras when it is true. */
export const useReady = () => useSyncExternalStore(never, () => true, () => false);

const useEarly = typeof document === 'undefined' ? useEffect : useLayoutEffect;
/** A ref for the outside of a part. It also tells enhance(), if the page runs it, that React looks after this one. */
export function usePart<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEarly(() => { if (ref.current) (ref.current as T & { gsReady?: boolean }).gsReady = true; }, []);
  return ref;
}

/** Runs after the form around a part is reset. React does that itself after a form action. */
export function useReset(ref: { current: HTMLElement | null }, after: () => void) {
  const latest = useRef(after);
  useEffect(() => { latest.current = after; });
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const reset = (event: Event) => { if (ref.current && (event.target as Element).contains(ref.current)) timer = setTimeout(() => latest.current()); };
    document.addEventListener('reset', reset);
    return () => { clearTimeout(timer); document.removeEventListener('reset', reset); };
  }, [ref]);
}

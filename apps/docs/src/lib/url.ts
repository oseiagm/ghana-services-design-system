const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Prefixes a site path with the deploy base path. */
export const url = (path: string) => `${base}${path}`;
export const isCurrent = (pathname: string, path: string) => pathname === url(path);
export const isInside = (pathname: string, path: string) => pathname.startsWith(url(path));

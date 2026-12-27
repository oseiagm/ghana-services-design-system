// Which browser the checks use. BROWSER=firefox or BROWSER=webkit (Safari's engine). Chromium is the default.
import { chromium, firefox, webkit } from 'playwright';
export const engine = process.env.BROWSER ?? 'chromium';
export const browser = { chromium, firefox, webkit }[engine];

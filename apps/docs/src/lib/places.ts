// Two photographs for each of Ghana's 16 regions. Pages share them out evenly, so no region gets more than another.
import places from './places.json';
import { componentGroups } from './components';
import { sections } from './site';
import { isCurrent } from './url';
export type Place = (typeof places)[number];
/** The regions in alphabetical order, each with its own places. */
export const regions = [...new Set(places.map((p) => p.regionId))].map((id) => { const own = places.filter((p) => p.regionId === id); return { id, name: own[0].region, places: own }; });
const menu = Object.entries(sections).filter(([slug]) => slug !== 'examples').flatMap(([, s]) => s.items.map((i) => i.path)); // Example pages have their own look.
const others = ['/components/', ...Object.keys(sections).map((s) => `/${s}/`), '/about/', '/accessibility/', '/cookies/', '/credits/', '/typeface/'];
export async function placeFor(pathname: string): Promise<Place | undefined> {
  const pages = [...new Set([...(await componentGroups()).flatMap((g) => g.items.map((i) => i.path)), ...menu, ...others])];
  const at = pages.findIndex((path) => isCurrent(pathname, path));
  if (at < 0) return undefined;
  const { places: own } = regions[(at * 7) % regions.length]; // Steps of seven, so neighbours in the menu look different.
  return own[Math.floor(at / regions.length) % own.length];
}

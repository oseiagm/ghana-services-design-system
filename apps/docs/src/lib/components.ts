import { getCollection } from 'astro:content';
export const groupOrder = ['Forms', 'Navigation', 'Page', 'Content'] as const;
export async function componentGroups() {
  const all = (await getCollection('components')).sort((a, b) => a.data.title.localeCompare(b.data.title));
  return groupOrder
    .map((title) => ({ title, entries: all.filter((e) => e.data.group === title) }))
    .filter((g) => g.entries.length)
    .map((g) => ({ ...g, items: g.entries.map((e) => ({ label: e.data.title, path: `/components/${e.id}/` })) }));
}

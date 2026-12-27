import type { CollectionEntry } from 'astro:content';
const sources = import.meta.glob<string>('../demos/**/*.astro', { eager: true, query: '?raw', import: 'default' });
const reactSources = import.meta.glob<string>('../demos/**/*.tsx', { eager: true, query: '?raw', import: 'default' });
/** One component page as plain Markdown, for people and tools that read text. */
export function componentMarkdown({ id, data, body }: CollectionEntry<'components'>) {
  const demos = data.demos.map((d) => `### ${d.title}\n\n${d.note ? `${d.note}\n\n` : ''}\`\`\`astro\n${sources[`../demos/${id}/${d.id}.astro`].trim()}\n\`\`\`\n\n\`\`\`tsx\n${reactSources[`../demos/${id}/${d.id}.tsx`].trim()}\n\`\`\``);
  return [
    `# ${data.title}`, data.summary, data.also ? `Also called: ${data.also}` : '', data.status === 'Draft' ? '' : `Status: ${data.status}`,
    '## Use it when', data.use.map((u) => `- ${u}`).join('\n'),
    '## Use something else when', data.avoid.map((a) => `- ${a.when} ${a.instead}`).join('\n'),
    '## Code', ...demos, body?.trim(),
    ...(data.words.length ? ['## Words that work', data.words.map((w) => `- Write "${w.good}", not "${w.bad}". ${w.why}`).join('\n')] : []),
    '## Accessibility', 'Built in:', data.access.built.map((x) => `- ${x}`).join('\n'), 'Your part:', data.access.you.map((x) => `- ${x}`).join('\n'),
    ...(data.keyboard.length ? ['## Keyboard', data.keyboard.map((k) => `- ${k.key}: ${k.action}`).join('\n')] : []),
  ].filter(Boolean).join('\n\n') + '\n';
}

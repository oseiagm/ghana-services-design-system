// Reads each component's options from its own code, so the table on its page is never out of date.
const files = import.meta.glob<string>('../../../../packages/astro/src/*.astro', { eager: true, query: '?raw', import: 'default' });
export interface Option { name: string; type: string; needed: boolean; start?: string; note?: string }

/** Splits text on a separator, ignoring any inside brackets, quotes or comments. */
function split(text: string, by: RegExp) {
  const out: string[] = []; let depth = 0, quote = '', from = 0;
  for (let i = 0; i < text.length; i++) {
    if (!quote && text.startsWith('/*', i)) { i = text.indexOf('*/', i) + 1; continue; }
    const c = text[i];
    if (quote) { if (c === quote) quote = ''; continue; }
    if (`'"\``.includes(c)) quote = c;
    else if ('{[('.includes(c)) depth++;
    else if ('}])'.includes(c)) depth--;
    else if (!depth && by.test(c)) { out.push(text.slice(from, i)); from = i + 1; }
  }
  return [...out, text.slice(from)].map((s) => s.trim()).filter(Boolean);
}
/** The text between a pair of curly brackets that opens at the given place. */
function inside(text: string, open: number) {
  let depth = 0;
  for (let i = open; i < text.length; i++) { if (text[i] === '{') depth++; if (text[i] === '}' && !--depth) return text.slice(open + 1, i); }
  return '';
}

export function optionsFor(slug: string): Option[] {
  const name = slug.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase());
  const file = (n: string) => files[`../../../../packages/astro/src/${n}.astro`];
  // Some components are only a wrapper, and the options are on each item inside.
  const code = file(name)?.includes('interface Props') ? file(name) : file(`${name}Item`) ?? file(name);
  if (!code) throw new Error(`No component file for ${slug}`);
  const at = code.search(/interface Props\s*{/);
  if (at < 0) return [];
  const starts = new Map<string, string>();
  const read = code.match(/const {([\s\S]*?)} = Astro\.props/)?.[1] ?? '';
  for (const part of split(read, /,/)) { const [, key, value] = part.match(/^(\w+)(?:\s*:\s*\w+)?\s*=\s*([\s\S]+)$/) ?? []; if (key && /^('.*'|\d+|true|false)$/.test(value)) starts.set(key, value.replace(/^'|'$/g, '')); }
  return split(inside(code, code.indexOf('{', at)), /;/).flatMap((part) => {
    const note = part.match(/\/\*\*\s*([\s\S]*?)\s*\*\//)?.[1];
    const [, key, optional, type] = part.replace(/\/\*[\s\S]*?\*\//g, '').trim().match(/^(\w+)(\?)?\s*:\s*([\s\S]+)$/) ?? [];
    if (!key || key === 'class') return [];
    return [{ name: key, type: type.replace(/\s+/g, ' ').replace(/^keyof typeof icons$/, 'the name of an icon'), needed: !optional, start: starts.get(key), note }];
  });
}

// Pages in Twi, Ewe and Hausa for Health and NIA. The words sit in one file for each language, such as health-tw.ts. Facts come in through {names}, from the English data.
import { rich, sameShape } from './agency';
import type { Lang } from './words';
export const local = ['tw', 'ee', 'ha'] as const;
export type Local = (typeof local)[number];
/** What a page can hold. A plain string is a paragraph, and can have [links](path) and {facts}. */
export type Block = string | { h: string } | { list: string[] } | { steps: string[][] } | { rows: string[][] } | { rowsOf: string[][] } | { links: string[][] } | { files: string[][] } | { notice: string; text: string; kind?: string } | { go: string; href: string; large?: boolean } | { table: string; caption: string; columns: string[]; labels: string[] } | { contact: string; visit: string };
export interface Words { title: string; lede: string; body: Block[] }
/** Puts the facts into a text, and keeps each price on one line. An unknown name stops the build. */
export const fill = (text: string, facts: Record<string, string>) => text.replace(/\{(\w+)\}/g, (_, k) => { if (!(k in facts)) throw new Error(`There is no fact called ${k}`); return facts[k]; }).replace(/(GH₵|US\$) (?=\d)/g, '$1\u00a0');
/** The facts, links and numbers in a text. They have to be the same in every language. */
const fixed = (text: string) => [...(text.match(/\{\w+\}|\]\([^)]*\)/g) ?? []), ...(text.replace(/\{\w+\}|\]\([^)]*\)/g, '').match(/\d+/g) ?? [])].sort().join(' ');
const compare = (a: unknown, b: unknown, where: string): void => {
  if (typeof a === 'string') { if (fixed(a) !== fixed(b as string)) throw new Error(`${where} has other facts: "${fixed(a)}" and "${fixed(b as string)}"`); }
  else if (a && typeof a === 'object') for (const k of Object.keys(a)) compare(a[k as never], (b as never)[k], `${where}.${k}`);
};
/** Stops the build when two languages do not say the same things with the same facts. */
export const sameWords = (a: unknown, b: unknown, where: string) => { sameShape(a, b, where); compare(a, b, where); };
/** Turns the text of a page into HTML. */
export const html = (facts: Record<string, string>, at: (path: string) => string) => (text: string) => rich(fill(text, facts), at);
/** Looks up a phrase that the English data holds, such as opening hours. */
export const phrase = (list: Record<string, string>, english: string) => { if (!(english in list)) throw new Error(`"${english}" has no translation`); return list[english]; };
export const langs = (list: readonly string[]) => list as Lang[];

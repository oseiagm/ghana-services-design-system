import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { componentMarkdown } from '../../lib/markdown';
export const getStaticPaths = async () => (await getCollection('components')).map((entry) => ({ params: { slug: entry.id }, props: { entry } }));
export const GET: APIRoute = ({ props }) => new Response(componentMarkdown(props.entry), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });

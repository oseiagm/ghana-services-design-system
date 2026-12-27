// Keeps the example answers in this browser tab only. Nothing is sent anywhere.
const KEY = 'gs-example-permit';
export type Answers = { name: string; phone: string; address: string; market: string; paidWith?: string };
export const sample: Answers = { name: 'Ama Example', phone: '024 000 0000', address: 'GA-000-0000', market: 'Sample Market' };
export function load(): Partial<Answers> { try { return JSON.parse(sessionStorage.getItem(KEY) ?? '{}'); } catch { return {}; } }
export function save(more: Partial<Answers>) { try { sessionStorage.setItem(KEY, JSON.stringify({ ...load(), ...more })); } catch { /* private mode: the example still works with sample answers */ } }

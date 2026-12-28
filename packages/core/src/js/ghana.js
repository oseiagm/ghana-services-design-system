// Checks for Ghanaian formats. They accept what people actually type, then tidy it.
// They check the shape only. They cannot tell you that a number exists or belongs to someone.

/**
 * What every check returns: the tidied value and how to show it, or a message that says how to fix it.
 * @template [T=string]
 * @typedef {{ ok: true, value: T, display: string, message?: undefined } | { ok: false, message: string, value?: undefined, display?: undefined }} Checked
 */
const ok = (value, display = value) => (/** @type {const} */ ({ ok: true, value, display }));
const fail = (message) => (/** @type {const} */ ({ ok: false, message }));
const strip = (input) => String(input ?? '').trim().replace(/[\s().\u2010-\u2015-]/g, '');

/**
 * Ghana phone number. value: +233240000000, display: 024 000 0000
 * @param {unknown} input
 * @returns {Checked}
 */
export function parsePhone(input) {
  const raw = strip(input);
  if (!raw) return fail('Enter your phone number');
  if (!/^\+?\d+$/.test(raw)) return fail('Phone number must only include numbers, spaces, brackets, hyphens and +');
  let local = null;
  const international = raw.match(/^(?:\+|00)?233(\d+)$/);
  if (international) local = international[1].replace(/^0/, '');
  else if (raw.startsWith('+') || raw.startsWith('00')) return fail('Enter a Ghana phone number, such as 024 000 0000');
  else if (raw.startsWith('0')) local = raw.slice(1);
  if (!local || !/^[1-9]\d{8}$/.test(local)) return fail('Enter a full phone number, such as 024 000 0000 or +233 24 000 0000');
  return ok(`+233${local}`, `0${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5)}`);
}

/**
 * Ghana Card personal ID number, such as GHA-000000000-0. The first three letters are a country code:
 * GHA for citizens, another code for everyone else. The last character can be a number or a letter.
 * Any three letters are accepted unless you pass prefixes. Use ['GHA'] to accept citizens only.
 * Sources disagree on the length, so it can be changed.
 * @param {unknown} input
 * @param {{ digits?: number, prefixes?: string[] }} [options]
 * @returns {Checked}
 */
export function parseGhanaCard(input, { digits = 9, prefixes } = {}) {
  const raw = strip(input).toUpperCase();
  if (!raw) return fail('Enter your Ghana Card number');
  const prefix = prefixes ? prefixes.find((p) => raw.startsWith(p)) : raw.match(/^[A-Z]{3}/)?.[0];
  if (!prefix) return fail(`Ghana Card number must start with ${prefixes ? prefixes.join(' or ') : '3 letters, such as GHA'}`);
  const rest = raw.slice(prefix.length);
  if (!/^\d*[A-Z]?$/.test(rest)) return fail(`Ghana Card number must only have numbers after ${prefix}, except the last character, which can be a letter`);
  if (rest.length !== digits + 1) return fail(`Ghana Card number must have ${digits + 1} characters after ${prefix}, such as ${prefix}-${'0'.repeat(digits)}-0`);
  return ok(`${prefix}-${rest.slice(0, digits)}-${rest.slice(digits)}`);
}

/**
 * GhanaPostGPS digital address, such as GA-000-0000
 * @param {unknown} input
 * @returns {Checked}
 */
export function parseDigitalAddress(input) {
  const raw = strip(input).toUpperCase();
  if (!raw) return fail('Enter your digital address, such as GA-000-0000');
  const m = raw.match(/^([A-Z][A-Z0-9])(\d{3,4})(\d{4})$/);
  if (!m) return fail('Enter a digital address in the right format, such as GA-000-0000');
  return ok(`${m[1]}-${m[2]}-${m[3]}`);
}

/**
 * Money in cedis. value is a whole number of pesewas, so sums stay exact.
 * @param {unknown} input
 * @returns {Checked<number>}
 */
export function parseCedis(input) {
  const raw = String(input ?? '').trim().replace(/^(GH₵|GHS|GHC|₵)\s*/i, '').replace(/[\s,]/g, '');
  if (!raw) return fail('Enter an amount in cedis');
  const m = raw.match(/^(\d{1,12})(?:\.(\d{1,2}))?$/);
  if (!m) return fail('Enter an amount in cedis, such as 150 or 150.50');
  const pesewas = Number(m[1]) * 100 + Number((m[2] ?? '').padEnd(2, '0'));
  return ok(pesewas, formatCedis(pesewas));
}

export const formatCedis = (/** @type {number} */ pesewas) =>
  `GH₵ ${(pesewas / 100).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

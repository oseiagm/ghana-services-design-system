import { enhance } from '@gsds/core';
// Keeps the answers in this browser tab only. Nothing is sent anywhere.
const KEY = 'gs-nita-complaint';
export type Complaint = { what: string; name: string; reply: 'phone' | 'email'; phone: string; email: string };
export function load(): Partial<Complaint> { try { return JSON.parse(sessionStorage.getItem(KEY) ?? '{}'); } catch { return {}; } }
export function save(more: Partial<Complaint>) { try { sessionStorage.setItem(KEY, JSON.stringify({ ...load(), ...more })); } catch { /* private mode: the example still works */ } }
export function forget() { try { sessionStorage.removeItem(KEY); } catch { /* nothing was kept */ } }

const title = document.title;
/** Shows each message beside its field and in a summary that takes the focus. Returns true when there is nothing wrong. */
export function showErrors(errors: Record<string, string | undefined>) {
  const box = document.querySelector<HTMLElement>('[data-errors]')!;
  for (const [id, message] of Object.entries(errors)) {
    const input = document.getElementById(id)!; const group = input.matches('[type=radio]') ? input.closest('fieldset')! : undefined; const target = group ?? input;
    document.getElementById(`${id}-error`)?.remove();
    const others = (target.getAttribute('aria-describedby') ?? '').split(' ').filter((d) => d && d !== `${id}-error`);
    if (message) {
      const p = document.createElement('p'), hidden = document.createElement('span');
      p.className = 'gs-error'; p.id = `${id}-error`; hidden.className = 'gs-visually-hidden'; hidden.textContent = 'Error: '; p.append(hidden, message);
      if (group) group.querySelector('legend')!.after(p); else input.before(p);
      others.push(p.id);
    }
    if (!group) message ? input.setAttribute('aria-invalid', 'true') : input.removeAttribute('aria-invalid');
    others.length ? target.setAttribute('aria-describedby', others.join(' ')) : target.removeAttribute('aria-describedby');
  }
  const wrong = Object.entries(errors).filter(([, m]) => m);
  box.replaceChildren(); document.title = wrong.length ? `Error: ${title}` : title;
  if (!wrong.length) return true;
  const summary = document.createElement('div'), h = document.createElement('h2'), list = document.createElement('ul');
  summary.className = 'gs-error-summary'; summary.tabIndex = -1; summary.setAttribute('role', 'group'); summary.setAttribute('aria-label', 'There is a problem'); summary.setAttribute('data-gs-focus', '');
  h.textContent = 'There is a problem';
  wrong.forEach(([id, m]) => { const li = document.createElement('li'), a = document.createElement('a'); a.href = `#${id}`; a.textContent = m!; li.append(a); list.append(li); });
  summary.append(h, list); box.append(summary); enhance(box);
  return false;
}

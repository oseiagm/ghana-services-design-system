// Optional extras. Every component works without this file.
import { cookieBanner } from './cookies.js';
import { countText, sendAnswer } from './shared.js';
import { autocomplete, exitThisPage, menu, onThisPage, passwordInput, share } from './fields.js';

/** Counts characters as people type. Screen readers hear it after a pause, not on every key. */
export function characterCount(box) {
  const input = box.querySelector('textarea, input');
  const shown = box.querySelector('[data-gs-count-text]');
  const max = Number(box.dataset.gsCount);
  if (!input || !shown || !max) return;
  const spoken = document.createElement('p');
  spoken.className = 'gs-visually-hidden';
  spoken.setAttribute('role', 'status');
  shown.after(spoken);
  let timer;
  const update = () => {
    const left = max - input.value.length;
    const text = countText(left);
    shown.textContent = text;
    shown.toggleAttribute('data-over', left < 0);
    return text;
  };
  input.addEventListener('input', () => { const text = update(); clearTimeout(timer); timer = setTimeout(() => { spoken.textContent = text; }, 1000); });
  update();
}

/** Moves focus to the summary when a page loads with errors, and from each link to its field. */
export function errorSummary(summary) {
  if (summary.hasAttribute('data-gs-focus')) summary.focus();
  summary.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    const field = link && document.getElementById(link.hash.slice(1));
    if (!field) return;
    event.preventDefault();
    (field.closest('fieldset') ?? field.closest('.gs-field') ?? field).scrollIntoView({ block: 'start' });
    field.focus({ preventScroll: true });
  });
}

/** Turns a list of links and sections into tabs. Without this, people see the links and every section. */
export function tabs(box) {
  const list = box.querySelector('.gs-tabs__list');
  const links = [...list.querySelectorAll('a')];
  const panels = links.map((a) => document.getElementById(a.hash.slice(1)));
  if (panels.some((p) => !p)) return;
  const show = (index, focus) => links.forEach((a, i) => {
    const on = i === index;
    a.setAttribute('aria-selected', String(on));
    a.tabIndex = on ? 0 : -1;
    panels[i].hidden = !on;
    if (on && focus) a.focus();
  });
  list.setAttribute('role', 'tablist');
  if (box.dataset.gsTabs) list.setAttribute('aria-label', box.dataset.gsTabs);
  links.forEach((a, i) => {
    a.parentElement.setAttribute('role', 'presentation');
    a.id ||= `${panels[i].id}-tab`;
    a.setAttribute('role', 'tab');
    a.setAttribute('aria-controls', panels[i].id);
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', a.id);
    panels[i].tabIndex = 0;
    a.addEventListener('click', (event) => { event.preventDefault(); show(i); });
    a.addEventListener('keydown', (event) => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: links.length - 1 }[event.key];
      if (to === undefined) return;
      event.preventDefault();
      show((to + links.length) % links.length, true);
    });
  });
  const wanted = links.findIndex((a) => a.hash === location.hash);
  show(Math.max(wanted, 0));
  box.setAttribute('data-ready', '');
}

/** Folds the header links behind a button when space is tight. Without this, the links always show. */
export function headerMenu(header) {
  const button = header.querySelector('.gs-header__menu');
  if (!button) return;
  button.hidden = false;
  header.setAttribute('data-gs-menu-ready', '');
  const set = (open) => { button.setAttribute('aria-expanded', String(open)); header.toggleAttribute('data-closed', !open); };
  set(false);
  // Safari does not focus a button when people click it, so do it here. Escape needs it.
  button.addEventListener('click', () => { button.focus(); set(button.getAttribute('aria-expanded') !== 'true'); });
  header.addEventListener('keydown', (event) => { if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true' && button.offsetParent) { set(false); button.focus(); } });
}

/** Returns people to the button that opened a dialog, and opens dialogs in browsers without command and commandfor. */
export function dialogButton(button) {
  // Safari does not focus a clicked button, so without this it would not know where to return.
  button.addEventListener('click', () => button.focus());
  if ('commandForElement' in HTMLButtonElement.prototype) return;
  button.addEventListener('click', () => {
    const dialog = document.getElementById(button.getAttribute('commandfor'));
    if (button.getAttribute('command') === 'show-modal') dialog?.showModal(); else dialog?.close(button.value);
  });
}

/** Says thank you in place. Without this, or if sending fails, the answer goes to the next page as usual. */
export function feedback(form) {
  const thanks = form.querySelector('.gs-feedback__thanks');
  let sending = false, usual = false;
  form.addEventListener('submit', async (event) => {
    if (usual) return;
    event.preventDefault();
    if (sending) return;
    sending = true;
    const button = event.submitter;
    if (await sendAnswer(form, button)) { form.setAttribute('data-answered', ''); thanks.hidden = false; thanks.focus({ preventScroll: true }); }
    else { usual = true; form.requestSubmit(button); }
  });
}

const parts = [
  ['[data-gs-count]', characterCount], ['.gs-error-summary', errorSummary], ['[data-gs-tabs]', tabs],
  ['.gs-header', headerMenu], ['button[command][commandfor]', dialogButton],
  ['[data-gs-cookies]', cookieBanner], ['[data-gs-password]', passwordInput], ['[data-gs-autocomplete]', autocomplete],
  ['[data-gs-on-this-page]', onThisPage], ['[data-gs-exit]', exitThisPage], ['[data-gs-share]', share], ['[data-gs-menu]', menu], ['[data-gs-feedback]', feedback],
];

/** Adds the extras to everything inside root. Safe to call again after adding content. */
export function enhance(root = document) {
  for (const [selector, start] of parts) for (const el of root.querySelectorAll(selector)) {
    if (el.gsReady) continue;
    el.gsReady = true;
    start(el);
  }
}

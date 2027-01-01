import { leave, matches, matchesText, onMove, onThreeShifts, plain, sectionInView } from './shared.js';

/** Lets people see the password they typed. It is hidden again before the form is sent. */
export function passwordInput(box) {
  const input = box.querySelector('input');
  const button = box.querySelector('button');
  const spoken = document.createElement('span');
  spoken.className = 'gs-visually-hidden';
  spoken.setAttribute('role', 'status');
  box.append(spoken);
  const show = (on) => {
    input.type = on ? 'text' : 'password';
    button.textContent = on ? 'Hide' : 'Show';
    button.setAttribute('aria-label', `${on ? 'Hide' : 'Show'} password`);
  };
  button.hidden = false;
  button.addEventListener('click', () => { const on = input.type === 'password'; show(on); spoken.textContent = `Your password is ${on ? 'showing' : 'hidden'}`; });
  input.form?.addEventListener('submit', () => show(false));
  const rule = document.getElementById(`${input.id}-rule`);
  if (rule) input.addEventListener('input', () => {
    const met = input.value.length >= input.minLength;
    if (met !== rule.hasAttribute('data-met')) spoken.textContent = met ? 'Your password is long enough' : 'Your password is too short';
    rule.toggleAttribute('data-met', met);
  });
}

/** Turns a long select into a box people can type in. The select stays, hidden, and is what the form sends. */
export function autocomplete(box) {
  const select = box.querySelector('select');
  const id = select.id;
  const options = [...select.options].filter((o) => o.value).map((o) => ({ value: o.value, label: o.label }));
  const make = (tag, attributes) => { const el = document.createElement(tag); for (const [k, v] of Object.entries(attributes)) if (v !== null) el.setAttribute(k, v); return el; };
  const input = make('input', {
    class: 'gs-input', type: 'text', id, role: 'combobox', autocomplete: 'off', spellcheck: 'false', 'aria-autocomplete': 'list', 'aria-expanded': 'false', 'aria-controls': `${id}-list`,
    'aria-describedby': select.getAttribute('aria-describedby'), 'aria-invalid': select.getAttribute('aria-invalid'), required: select.required ? '' : null,
  });
  const list = make('ul', { id: `${id}-list`, role: 'listbox', 'aria-label': box.querySelector('label').textContent });
  const spoken = make('p', { class: 'gs-visually-hidden', role: 'status' });
  const combo = make('div', { class: 'gs-combo' });
  let shown = [];
  let active = -1;
  let timer;

  const close = () => { list.hidden = true; active = -1; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); };
  const choose = (o) => { input.value = o.label; select.value = o.value; select.dispatchEvent(new Event('change', { bubbles: true })); close(); };
  const move = (to) => {
    active = to;
    [...list.children].forEach((li, i) => { li.toggleAttribute('data-active', i === to); li.setAttribute('aria-selected', String(i === to)); });
    if (to < 0) { input.removeAttribute('aria-activedescendant'); return; }
    input.setAttribute('aria-activedescendant', list.children[to].id);
    list.children[to].scrollIntoView({ block: 'nearest' });
  };
  const open = (text) => {
    shown = matches(options, text);
    list.replaceChildren(...shown.map((o, i) => { const li = make('li', { id: `${id}-option-${i}`, role: 'option', 'aria-selected': 'false' }); li.textContent = o.label; return li; }));
    list.hidden = !shown.length;
    input.setAttribute('aria-expanded', String(shown.length > 0));
    move(-1);
    clearTimeout(timer);
    timer = setTimeout(() => { spoken.textContent = matchesText(shown.length); }, 700);
  };

  input.addEventListener('input', () => { select.value = ''; open(input.value); });
  input.addEventListener('click', () => { if (list.hidden) open(select.value ? '' : input.value); });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (list.hidden) open(select.value ? '' : input.value);
      if (!shown.length) return;
      const step = event.key === 'ArrowDown' ? 1 : -1;
      move(active < 0 ? (step > 0 ? 0 : shown.length - 1) : (active + step + shown.length) % shown.length);
    } else if (event.key === 'Enter' && !list.hidden && active >= 0) { event.preventDefault(); choose(shown[active]); }
    else if (event.key === 'Escape' && !list.hidden) { event.preventDefault(); event.stopPropagation(); close(); }
  });
  // Keep focus in the box while the mouse presses a choice.
  list.addEventListener('mousedown', (event) => event.preventDefault());
  list.addEventListener('click', (event) => { const i = [...list.children].indexOf(event.target.closest('[role="option"]')); if (i >= 0) choose(shown[i]); });
  input.addEventListener('blur', () => {
    const exact = options.find((o) => plain(o.label) === plain(input.value));
    if (exact && select.value !== exact.value) choose(exact); else close();
  });

  input.value = select.value ? select.selectedOptions[0].label : '';
  select.id = `${id}-select`;
  select.required = false;
  const shell = select.closest('.gs-select');
  combo.append(input, list, spoken);
  shell.after(combo);
  shell.hidden = true;
  shell.style.display = 'none';
  close();
}

/** Marks the section people are reading in a list of links to it. */
export function onThisPage(nav) {
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const parts = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  if (!links.length || parts.some((p) => !p)) return;
  const mark = () => {
    const now = sectionInView(parts);
    links.forEach((a, i) => { if (i === now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  };
  onMove(mark);
  mark();
}

/** Clears the screen at once and leaves, without adding this page to the Back button. Pressing Shift three times does the same. */
export function exitThisPage(link) {
  link.addEventListener('click', (event) => { event.preventDefault(); leave(link.href); });
  if (!link.closest('[data-gs-preview]')) onThreeShifts(() => leave(link.href));
}

/** Adds a button that copies the link. The other ways to share are ordinary links. */
export function share(box) {
  const button = box.querySelector('button');
  if (!button || !navigator.clipboard) return;
  const label = button.lastChild, copy = label.textContent;
  const spoken = document.createElement('p');
  spoken.className = 'gs-visually-hidden';
  spoken.setAttribute('role', 'status');
  box.append(spoken);
  button.parentElement.hidden = false;
  let timer;
  button.addEventListener('click', async () => {
    let text = box.dataset.copied ?? 'Link copied';
    try { await navigator.clipboard.writeText(box.dataset.gsShare); } catch { text = box.dataset.failed ?? 'Could not copy'; }
    label.textContent = text;
    spoken.textContent = text;
    clearTimeout(timer);
    timer = setTimeout(() => { label.textContent = copy; spoken.textContent = ''; }, 4000);
  });
}

/** Closes an open menu with Escape, or when people press or tab outside it. */
export function menu(details) {
  const outside = (event) => { if (details.open && !details.contains(event.target)) details.open = false; };
  document.addEventListener('click', outside);
  document.addEventListener('focusin', outside);
  details.addEventListener('keydown', (event) => { if (event.key === 'Escape' && details.open) { details.open = false; details.querySelector('summary').focus(); } });
}

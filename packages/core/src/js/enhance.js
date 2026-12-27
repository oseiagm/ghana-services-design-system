// Optional extras. Every component works without this file.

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
    const n = Math.abs(left);
    const text = `You have ${n.toLocaleString('en-GB')} ${n === 1 ? 'character' : 'characters'} ${left < 0 ? 'too many' : 'left'}`;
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

const parts = [['[data-gs-count]', characterCount], ['.gs-error-summary', errorSummary]];

/** Adds the extras to everything inside root. Safe to call again after adding content. */
export function enhance(root = document) {
  for (const [selector, start] of parts) for (const el of root.querySelectorAll(selector)) {
    if (el.gsReady) continue;
    el.gsReady = true;
    start(el);
  }
}

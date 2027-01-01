type Choice = 'system' | 'light' | 'dark';
const root = document.documentElement;
const system = matchMedia('(prefers-color-scheme: dark)');

const choice = (): Choice => (root.dataset.theme as Choice) ?? 'system';

function sync() {
  const mode = root.dataset.theme ?? (system.matches ? 'dark' : 'light');
  root.dataset.mode = mode;
  document.querySelectorAll<HTMLElement>('[data-theme-toggle]').forEach((el) => { el.title = (mode === 'dark' ? el.dataset.toLight : el.dataset.toDark) ?? ''; });
  document.querySelectorAll<HTMLInputElement>('[data-theme-choice]').forEach((el) => { el.checked = el.value === choice(); });
}

function set(next: Choice) {
  // Every colour changes at once. Otherwise buttons and links fade a moment behind the page.
  root.dataset.switching = '';
  if (next === 'system') delete root.dataset.theme; else root.dataset.theme = next;
  try { next === 'system' ? localStorage.removeItem('gs-theme') : localStorage.setItem('gs-theme', next); } catch { /* storage can be blocked */ }
  sync();
  getComputedStyle(document.body).color;
  requestAnimationFrame(() => requestAnimationFrame(() => { delete root.dataset.switching; }));
}

document.querySelectorAll<HTMLElement>('[data-theme-toggle]').forEach((el) => el.addEventListener('click', () => set(root.dataset.mode === 'dark' ? 'light' : 'dark')));
document.querySelectorAll<HTMLInputElement>('[data-theme-choice]').forEach((el) => el.addEventListener('change', () => set(el.value as Choice)));
system.addEventListener('change', sync);
sync();

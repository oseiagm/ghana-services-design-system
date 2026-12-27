type Choice = 'system' | 'light' | 'dark';
const root = document.documentElement;
const system = matchMedia('(prefers-color-scheme: dark)');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const choice = (): Choice => (root.dataset.theme as Choice) ?? 'system';

function sync() {
  const mode = root.dataset.theme ?? (system.matches ? 'dark' : 'light');
  root.dataset.mode = mode;
  document.querySelectorAll('[data-theme-label]').forEach((el) => { el.textContent = `Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`; el.closest('button')!.title = el.textContent; });
  document.querySelectorAll('[data-theme-word]').forEach((el) => { el.textContent = mode === 'dark' ? 'Light mode' : 'Dark mode'; });
  document.querySelectorAll<HTMLInputElement>('[data-theme-choice]').forEach((el) => { el.checked = el.value === choice(); });
}

function set(next: Choice) {
  const apply = () => {
    if (next === 'system') delete root.dataset.theme; else root.dataset.theme = next;
    try { next === 'system' ? localStorage.removeItem('gs-theme') : localStorage.setItem('gs-theme', next); } catch { /* storage can be blocked */ }
    sync();
  };
  if (document.startViewTransition && !calm.matches) document.startViewTransition(apply); else apply();
}

document.querySelectorAll<HTMLElement>('[data-theme-toggle]').forEach((el) => {
  el.hidden = false;
  el.addEventListener('click', () => set(root.dataset.mode === 'dark' ? 'light' : 'dark'));
});
document.querySelectorAll<HTMLInputElement>('[data-theme-choice]').forEach((el) => el.addEventListener('change', () => set(el.value as Choice)));
system.addEventListener('change', sync);
sync();

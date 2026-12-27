// Puts a bar with the language and a Copy button above each code block. Demos have their own.
const names: Record<string, string> = { js: 'JavaScript', html: 'HTML', css: 'CSS', astro: 'Astro', sh: 'Terminal', bash: 'Terminal', json: 'JSON', php: 'PHP' };
document.querySelectorAll<HTMLElement>('.astro-code').forEach((pre) => {
  if (pre.closest('.demo')) return;
  const box = document.createElement('div');
  box.className = 'snippet';
  const name = document.createElement('span');
  name.textContent = names[pre.dataset.language ?? ''] ?? 'Code';
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Copy';
  button.setAttribute('aria-label', `Copy ${name.textContent} code`);
  const said = document.createElement('span');
  said.className = 'gs-visually-hidden';
  said.setAttribute('role', 'status');
  pre.before(box);
  box.append(name, button, said, pre);
  let wait: ReturnType<typeof setTimeout>;
  button.addEventListener('click', async () => {
    let result = 'Copied';
    try { await navigator.clipboard.writeText(pre.innerText); } catch { result = 'Could not copy'; }
    button.textContent = said.textContent = result;
    clearTimeout(wait);
    wait = setTimeout(() => { button.textContent = 'Copy'; said.textContent = ''; }, 2000);
  });
});

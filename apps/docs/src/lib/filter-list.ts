/** Shows only the rows that match the ticked filters, and says how many there are. Without scripts every row shows. */
export function filterList(many: string, one: string) {
  const box = document.querySelector<HTMLElement>('[data-filter]')!;
  const rows = [...document.querySelectorAll<HTMLElement>('[data-kind]')];
  const inputs = [...box.querySelectorAll('input')];
  const run = () => {
    const wanted = inputs.filter((i) => i.checked).map((i) => i.value);
    rows.forEach((r) => { r.hidden = wanted.length > 0 && !wanted.includes(r.dataset.kind!); });
    const n = rows.filter((r) => !r.hidden).length;
    document.querySelector('[data-count]')!.textContent = `${n} ${n === 1 ? one : many}`;
  };
  // The menu links to a list that is filtered already, such as ?type=policy.
  const asked = new URLSearchParams(location.search).get('type');
  inputs.forEach((i) => { if (i.value === asked) i.checked = true; });
  box.hidden = false; box.addEventListener('change', run); run();
}

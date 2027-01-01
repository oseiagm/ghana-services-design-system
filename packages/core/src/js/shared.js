// The thinking behind the extras, without the page. The scripts here and the React components both use it, so they always agree.

/** Says how many characters are left, or how many are too many. */
export const countText = (/** @type {number} */ left) => {
  const n = Math.abs(left);
  return `You have ${n.toLocaleString('en-GB')} ${n === 1 ? 'character' : 'characters'} ${left < 0 ? 'too many' : 'left'}`;
};

/** Makes text easy to compare: no accents, no capitals, and plain letters for ɛ, ɔ and ŋ. */
export const plain = (/** @type {string} */ text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/ɛ/g, 'e').replace(/ɔ/g, 'o').replace(/ŋ/g, 'n').trim();

/**
 * The choices that contain the text, with those that start with it first.
 * @template {{ label: string }} T
 * @param {T[]} options
 * @param {string} text
 * @returns {T[]}
 */
export function matches(options, text) {
  const wanted = plain(text);
  return options.map((o) => ({ o, find: plain(o.label) })).filter((x) => x.find.includes(wanted))
    .sort((a, b) => Number(b.find.startsWith(wanted)) - Number(a.find.startsWith(wanted))).map((x) => x.o);
}

/** What screen readers hear after people type. */
export const matchesText = (/** @type {number} */ n) => (n ? `${n} ${n === 1 ? 'choice' : 'choices'}` : 'Nothing matches. Check the spelling.');

/**
 * Which section people are reading, counting from 0.
 * @param {Element[]} sections
 */
export function sectionInView(sections) {
  const line = Math.min(innerHeight * 0.3, 200);
  let now = sections.findLastIndex((s) => s.getBoundingClientRect().top <= line);
  // Short sections at the end can never reach the line, so go by the link that was pressed, or the last one.
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) {
    const pressed = sections.findIndex((s) => s.matches(':target'));
    now = pressed >= now && pressed > -1 ? pressed : sections.length - 1;
  }
  return Math.max(now, 0);
}

/**
 * Calls back when people may have moved to another section, once for each frame at most. Returns a function that stops it.
 * @param {() => void} mark
 */
export function onMove(mark) {
  let frame = 0;
  const soon = () => { frame ||= requestAnimationFrame(() => { frame = 0; mark(); }); };
  addEventListener('scroll', soon, { passive: true });
  addEventListener('resize', soon);
  addEventListener('hashchange', soon);
  return () => { cancelAnimationFrame(frame); removeEventListener('scroll', soon); removeEventListener('resize', soon); removeEventListener('hashchange', soon); };
}

/** Clears the screen at once and leaves, without adding this page to the Back button. */
export function leave(/** @type {string} */ href) {
  document.body.replaceChildren();
  document.title = 'Loading';
  location.replace(href);
}

/**
 * Calls back when people press Shift three times. Returns a function that stops it.
 * @param {() => void} go
 */
export function onThreeShifts(go) {
  let presses = 0;
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let timer;
  const press = (/** @type {KeyboardEvent} */ event) => {
    presses = event.key === 'Shift' ? presses + 1 : 0;
    clearTimeout(timer);
    timer = setTimeout(() => { presses = 0; }, 3000);
    if (presses === 3) go();
  };
  document.addEventListener('keyup', press);
  return () => { clearTimeout(timer); document.removeEventListener('keyup', press); };
}

/**
 * Sends the answer to "Was this page useful?" without leaving the page. False means it may not have arrived.
 * A page that wants to send the answer itself can cancel the "gs:feedback" event.
 * @param {HTMLFormElement} form
 * @param {HTMLElement | null} button The one that was pressed.
 */
export async function sendAnswer(form, button) {
  const answer = button instanceof HTMLButtonElement ? button.value : '';
  if (!form.dispatchEvent(new CustomEvent('gs:feedback', { bubbles: true, cancelable: true, detail: { answer } }))) return true;
  try { return (await fetch(form.action, { method: 'POST', body: new URLSearchParams({ useful: answer }) })).ok; } catch { return false; }
}

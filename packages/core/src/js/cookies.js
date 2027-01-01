// Asks about extra cookies, and remembers the answer for six months.

/** 'yes', 'no', or undefined when the person has not chosen yet. */
export function cookieChoice(name = 'gs-cookies') {
  const found = document.cookie.split('; ').find((c) => c.startsWith(`${name}=`))?.slice(name.length + 1);
  return found === 'yes' || found === 'no' ? found : undefined;
}

/** Saves the choice and tells the page, with a "gs:cookies" event on the document. */
export function setCookieChoice(choice, name = 'gs-cookies') {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${choice}; Max-Age=15552000; Path=/; SameSite=Lax${secure}`;
  document.dispatchEvent(new CustomEvent('gs:cookies', { detail: { choice } }));
}

/** Shows the banner until someone chooses, then closes it. Without scripts it stays hidden, as there is nothing to agree to. */
export function cookieBanner(banner) {
  const name = banner.dataset.gsCookies;
  const preview = banner.closest('[data-gs-preview]');
  delete document.documentElement.dataset.gsAsk;
  if (!preview && cookieChoice(name)) return;
  // Screen readers hear the answer. Everyone else sees the banner close.
  const spoken = document.createElement('p');
  spoken.className = 'gs-visually-hidden';
  spoken.setAttribute('role', 'status');
  banner.after(spoken);
  banner.hidden = false;
  banner.addEventListener('click', (event) => {
    const button = event.target.closest('[data-gs-cookies-set]');
    if (!button) return;
    if (!preview) setCookieChoice(button.dataset.gsCookiesSet, name);
    banner.hidden = true;
    spoken.textContent = button.dataset.gsCookiesSaid ?? '';
    if (!preview) document.querySelector('main')?.focus({ preventScroll: true });
  });
}

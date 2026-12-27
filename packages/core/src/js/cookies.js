// Asks about extra cookies, and remembers the answer for a year.

/** 'yes', 'no', or undefined when the person has not chosen yet. */
export function cookieChoice(name = 'gs-cookies') {
  const found = document.cookie.split('; ').find((c) => c.startsWith(`${name}=`))?.slice(name.length + 1);
  return found === 'yes' || found === 'no' ? found : undefined;
}

/** Saves the choice and tells the page, with a "gs:cookies" event on the document. */
export function setCookieChoice(choice, name = 'gs-cookies') {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${choice}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
  document.dispatchEvent(new CustomEvent('gs:cookies', { detail: { choice } }));
}

/** Shows the banner until someone chooses. Without scripts it stays hidden, as there is nothing to agree to. */
export function cookieBanner(banner) {
  const name = banner.dataset.gsCookies;
  const preview = banner.closest('[data-gs-preview]');
  if (!preview && cookieChoice(name)) return;
  const ask = banner.querySelector('[data-gs-cookies-ask]');
  const done = banner.querySelector('[data-gs-cookies-done]');
  banner.hidden = false;
  banner.addEventListener('click', (event) => {
    const choice = event.target.closest('[data-gs-cookies-set]')?.dataset.gsCookiesSet;
    if (choice) {
      if (!preview) setCookieChoice(choice, name);
      done.querySelector('[data-gs-cookies-answer]').textContent = choice === 'yes' ? 'accepted' : 'rejected';
      ask.hidden = true;
      done.hidden = false;
      done.focus();
    } else if (event.target.closest('[data-gs-cookies-hide]')) {
      banner.hidden = true;
      document.querySelector('main')?.focus({ preventScroll: true });
    }
  });
}

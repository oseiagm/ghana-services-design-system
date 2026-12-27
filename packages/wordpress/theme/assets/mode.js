// The dark mode button. Without this file, pages follow the setting on the person's device.
( () => {
  const root = document.documentElement;
  const system = matchMedia( '(prefers-color-scheme: dark)' );
  const buttons = document.querySelectorAll( '[data-mode-button]' );
  const mode = () => root.dataset.theme || ( system.matches ? 'dark' : 'light' );
  const show = () => buttons.forEach( ( b ) => { b.hidden = false; b.textContent = mode() === 'dark' ? b.dataset.light : b.dataset.dark; } );
  buttons.forEach( ( b ) => b.addEventListener( 'click', () => {
    root.dataset.theme = mode() === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem( 'gs-theme', root.dataset.theme ); } catch ( e ) { /* Storage can be blocked. */ }
    show();
  } ) );
  system.addEventListener( 'change', show );
  show();
} )();

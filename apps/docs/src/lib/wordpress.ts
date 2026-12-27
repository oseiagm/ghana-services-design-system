// How to add each component in WordPress. The code comes from the theme itself, so it is always what the theme uses.
const files = import.meta.glob<string>('../../../../packages/wordpress/theme/patterns/*.php', { eager: true, query: '?raw', import: 'default' });
const pattern = (name: string) => {
  const file = files[`../../../../packages/wordpress/theme/patterns/${name}.php`];
  if (!file) throw new Error(`No WordPress pattern called ${name}`);
  return file.slice(file.indexOf('?>') + 2).trim();
};
const built = (say: string) => ({ say });
const blocks = (say: string, code: string) => ({ say, code });

export const themeUse: Record<string, { say: string; code?: string }> = {
  accordion: blocks('This is the “Questions and answers” pattern.', pattern('questions')),
  breadcrumbs: built('Breadcrumbs are already at the top of every page. They follow the order of your pages.'),
  button: blocks('This is the Buttons block.', '<!-- wp:buttons -->\n<div class="wp-block-buttons"><!-- wp:button -->\n<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="#">Start now</a></div>\n<!-- /wp:button --></div>\n<!-- /wp:buttons -->'),
  callout: blocks('This is the “Callout” pattern.', pattern('callout')),
  card: blocks('This is the “Cards” pattern.', pattern('cards')),
  'contact-details': blocks('This is the “Contact details” pattern.', pattern('contact-details')),
  'event-list': blocks('This is the “Events” pattern.', pattern('events')),
  'file-download': blocks('This is the File download block. Choose a file, and it shows the type and size for you.', '<!-- wp:ghana-services/file-download /-->'),
  footer: built('The footer is already on every page. For a ministry, open it under Appearance, Editor, choose Replace, and pick Footer for a ministry.'),
  header: built('The header is already on every page. For a ministry, open it under Appearance, Editor, choose Replace, and pick the white or gold one.'),
  'key-figures': blocks('This is the “Key figures” pattern.', pattern('key-figures')),
  'news-list': blocks('This is the “Latest news” pattern. It shows your newest posts by itself.', pattern('news')),
  notice: blocks('This is the “Notice” pattern. Pick the kind under Styles.', pattern('notice')),
  'office-location': blocks('This is the “Office location” pattern.', pattern('office-location')),
  'official-banner': built('The banner shows by itself on addresses that end in .gov.gh, and nowhere else.'),
  'person-card': blocks('This is the “Leadership” pattern. Add a picture above each name.', pattern('leadership')),
  pagination: built('Page numbers are already on news and search pages.'),
  search: blocks('This is the Search block.', '<!-- wp:search {"label":"Search this website","buttonText":"Search"} /-->'),
  'skip-link': built('WordPress already adds a skip link to every page.'),
  'step-list': blocks('This is the “Steps” pattern.', pattern('steps')),
  tile: blocks('This is the “Tiles” pattern.', pattern('tiles')),
};
/** Any other HTML, ready to paste into the editor. */
export const asHtmlBlock = (html: string) => `<!-- wp:html -->\n${html}\n<!-- /wp:html -->`;

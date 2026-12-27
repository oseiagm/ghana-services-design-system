export const site = {
  name: 'Ghana Services Design System',
  short: 'Ghana Services',
  // The line at the very top of every page. It must stay true: only a site the government runs may call itself official.
  banner: "A design system for Ghana's public services",
  version: '0.1.0',
  description: "An independent, open-source design system for Ghana's public services. Accessible components, patterns and guidance for services that work for everyone.",
};
export const nav = [
  { label: 'Get started', path: '/get-started/' },
  { label: 'Foundations', path: '/foundations/' },
  { label: 'Components', path: '/components/' },
  { label: 'Patterns', path: '/patterns/' },
  { label: 'Examples', path: '/examples/' },
];
export const planned = [
  { slug: 'get-started', title: 'Get started', lede: 'Add the design system to a new or existing service.', items: ['Plain HTML and CSS', 'Astro', 'WordPress'] },
  { slug: 'foundations', title: 'Foundations', lede: 'The colours, type, spacing and writing style that every component shares.', items: ['Colour in light and dark', 'Typography', 'Spacing and layout', 'Icons', 'Motion', 'Accessibility', 'Writing style', 'Design tokens'] },
  { slug: 'patterns', title: 'Patterns', lede: 'Ways to ask for the things Ghanaian services need most.', items: ['Ghana Card number', 'Phone number', 'Digital address', 'Mobile money payment', 'Check your answers', 'Confirmation'] },
  { slug: 'examples', title: 'Example services', lede: 'Whole pages for an agency we made up, showing the parts working together.', items: ['Agency home page', 'Permit application', 'Statistics announcement'] },
];

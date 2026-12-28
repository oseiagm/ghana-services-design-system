export const site = {
  name: 'Ghana Services Design System',
  version: '0.2.0',
  description: "An independent, open-source design system for Ghana's public services. Shared rules and ready-made components for services that are simple, accessible and easy to recognise.",
};
export const nav = [
  { label: 'Get started', path: '/get-started/' },
  { label: 'Foundations', path: '/foundations/' },
  { label: 'Components', path: '/components/' },
  { label: 'Patterns', path: '/patterns/' },
  { label: 'Examples', path: '/examples/' },
];
export const sections = {
  'get-started': { title: 'Get started', lede: 'Add the design system to a new or existing service.', items: [
    { label: 'HTML and CSS', path: '/get-started/html/', text: 'Two files and a font. Works with any website or framework.' },
    { label: 'Astro', path: '/get-started/astro/', text: 'Ready-made components for Astro projects.' },
    { label: 'React', path: '/get-started/react/', text: 'Ready-made components for React and Next.js.' },
    { label: 'WordPress', path: '/get-started/wordpress/', text: 'A free theme with ready-made pages, and a check before you go live.' },
  ] },
  foundations: { title: 'Foundations', lede: 'The colours, type, spacing and writing style that every component shares.', items: [
    { label: 'Colour', path: '/foundations/colour/', text: 'Colours by the job they do, in light and dark.' },
    { label: 'Typography', path: '/foundations/typography/', text: 'Sizes, weights and how to set text that is easy to read.' },
    { label: 'Spacing and layout', path: '/foundations/layout/', text: 'Nine spaces, one page width and simple grids.' },
    { label: 'Icons', path: '/foundations/icons/', text: 'A small set, and when to use one.' },
    { label: 'Motion', path: '/foundations/motion/', text: 'Short, useful movement that people can turn off.' },
    { label: 'Accessibility', path: '/foundations/accessibility/', text: 'What the components do for you, and what is left for you to do.' },
    { label: 'Writing', path: '/foundations/writing/', text: 'Plain English, dates, money, numbers and names.' },
    { label: 'Coat of arms', path: '/foundations/coat-of-arms/', text: 'Who may use it, and how to show it with respect.' },
    { label: 'Design tokens', path: '/foundations/tokens/', text: 'Every value by name, as CSS variables and JSON.' },
  ] },
  patterns: { title: 'Patterns', lede: 'Ways to ask for the things Ghanaian services need most.', items: [
    { label: 'Ghana Card number', path: '/patterns/ghana-card/', text: 'Ask for the number in a way that is easy to copy from the card.' },
    { label: 'Phone number', path: '/patterns/phone-number/', text: 'Accept every way people write one.' },
    { label: 'Digital address', path: '/patterns/digital-address/', text: 'Ask for a GhanaPostGPS address, and help people who do not know theirs.' },
    { label: 'Mobile money payment', path: '/patterns/mobile-money/', text: 'Take a payment safely, without ever asking for a PIN.' },
    { label: 'Check your answers', path: '/patterns/check-answers/', text: 'Let people check and change what they entered.' },
    { label: 'Confirmation', path: '/patterns/confirmation/', text: 'Tell people it worked, and what happens next.' },
    { label: 'Page not found', path: '/patterns/page-not-found/', text: 'Help people who reach a page that is not there.' },
  ] },
  examples: { title: 'Example services', lede: 'Whole pages for an agency we made up, showing the parts working together.', items: [
    { label: 'Agency home page', path: '/examples/agency/', text: 'A front door that puts the most used services first.' },
    { label: 'Permit application', path: '/examples/permit/', text: 'From the start page to the confirmation, with errors, answers to check and a payment.' },
    { label: 'Permit application in React', path: '/examples/permit-react/', text: 'The same application, built with the React components.' },
    { label: 'Statistics announcement', path: '/examples/statistics/', text: 'New figures, with the main point first and the full table below.' },
  ] },
};
export type Section = keyof typeof sections;

# Contributing

## Add or change a component

1. CSS goes in `packages/core/src/css`. Use the named colours and sizes, never your own values.
2. It must work without JavaScript. Extras go in `packages/core/src/js`, listed in `enhance.js`.
3. The Astro component in `packages/astro/src` only writes HTML. Export it from `index.js`.
4. Add the React component in `packages/react/src`, with the same options and the same HTML, and export it from `index.ts`. If it uses state or effects, start the file with `'use client'`. Thinking that both versions need goes in `packages/core/src/js/shared.js`.
5. Describe it in `apps/docs/src/content/components/<name>.md`. The website builds the page from that file. Say what is built in for accessibility and what is left to others under `access`. Add other names people may search for under `also`, and good and bad wording under `words`.
6. Put each demo in `apps/docs/src/demos/<name>/<id>.astro`, with a React version beside it that ends in `.tsx`. The code people copy comes from the demo itself. `pnpm test:unit` fails if the two do not write the same HTML.
7. Run `pnpm build`, `pnpm test:unit` and `pnpm test:browser`.

## Status

- **Draft**: new, and may change. The website shows no label for this, because everything starts here.
- **Ready to try**: used in at least one real service.
- **Stable**: tested with disabled people, and will not change without warning.

## Writing

Use plain English and short sentences. Example people, agencies and numbers must be made up.

// Starts the React demo on a page. Only the code for that demo is loaded.
import { StrictMode, createElement, type ComponentType } from 'react';
import { hydrateRoot } from 'react-dom/client';
const demos = import.meta.glob<{ default: ComponentType }>('../demos/**/*.tsx');
const box = document.querySelector<HTMLElement>('[data-react-demo]')!;
const { default: Demo } = await demos[`../demos/${box.dataset.reactDemo}.tsx`]();
hydrateRoot(box, createElement(StrictMode, null, createElement(Demo)));

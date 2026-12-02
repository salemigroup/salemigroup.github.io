// @ts-check
import { defineConfig } from 'astro/config';

// Served from the root of https://salemigroup.github.io/ (the repo is salemigroup.github.io).
// Local dev runs at: http://localhost:4321/
export default defineConfig({
  site: 'https://salemigroup.github.io',
  base: '/',
  output: 'static',
  // Put the CSS inside each page. With separate hashed .css files, a browser
  // holding a cached page after a deploy asks for a stylesheet that no longer
  // exists and shows the page unstyled.
  build: { inlineStylesheets: 'always' },
});

// @ts-check
import { defineConfig } from 'astro/config';

// Served from the root of https://salemigroup.github.io/ (the repo is salemigroup.github.io).
// Local dev runs at: http://localhost:4321/
export default defineConfig({
  site: 'https://salemigroup.github.io',
  base: '/',
  output: 'static',
});

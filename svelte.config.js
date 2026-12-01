import adapter from '@sveltejs/adapter-cloudflare';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),
  // '/id' listed explicitly so the Indonesian page is always prerendered
  kit: { adapter: adapter(), prerender: { entries: ['*', '/id'] } }
};
export default config;

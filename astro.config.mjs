import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Site is served from https://publifix.github.io/el-pijo/ (GitHub Pages project site).
// If a custom domain is configured later, change `base` to '/' and update `site` accordingly.
export default defineConfig({
  site: 'https://publifix.github.io',
  base: '/el-pijo',
  vite: {
    plugins: [tailwindcss()],
  },
});

import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/static';
import sitemap from '@astrojs/sitemap';
import rehypeH1ToH2 from './rehype-h1-to-h2.mjs';

export default defineConfig({
  site: 'https://amoscomposites.cn',
  output: 'static',
  adapter: vercel(),
  compressHTML: true,
  markdown: {
    rehypePlugins: [rehypeH1ToH2]
  },
  integrations: [sitemap()],
  build: {
    format: 'file'
  }
});

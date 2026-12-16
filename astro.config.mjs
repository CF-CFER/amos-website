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
  integrations: [sitemap({
    serialize(item) {
      item.lastmod = new Date('2026-12-16T00:00:00Z').toISOString();
      const zhMap = {
        'https://amoscomposites.cn/': 'https://www.txjs888.cn/',
        'https://amoscomposites.cn/about': 'https://www.txjs888.cn/about/',
        'https://amoscomposites.cn/about/': 'https://www.txjs888.cn/about/',
        'https://amoscomposites.cn/carbon-fiber-filament': 'https://www.txjs888.cn/carbon-fiber-filament/',
        'https://amoscomposites.cn/carbon-fiber-filament/': 'https://www.txjs888.cn/carbon-fiber-filament/',
        'https://amoscomposites.cn/carbon-fiber-powder': 'https://www.txjs888.cn/carbon-fiber-powder/',
        'https://amoscomposites.cn/carbon-fiber-powder/': 'https://www.txjs888.cn/carbon-fiber-powder/',
        'https://amoscomposites.cn/chopped-carbon-fiber': 'https://www.txjs888.cn/chopped-carbon-fiber/',
        'https://amoscomposites.cn/chopped-carbon-fiber/': 'https://www.txjs888.cn/chopped-carbon-fiber/',
        'https://amoscomposites.cn/carbon-fiber-fabric': 'https://www.txjs888.cn/carbon-fiber-fabric/',
        'https://amoscomposites.cn/carbon-fiber-fabric/': 'https://www.txjs888.cn/carbon-fiber-fabric/',
        'https://amoscomposites.cn/nickel-plated-carbon': 'https://www.txjs888.cn/nickel-plated-carbon-fiber/',
        'https://amoscomposites.cn/nickel-plated-carbon/': 'https://www.txjs888.cn/nickel-plated-carbon-fiber/',
      };
      const enUrl = item.url.endsWith('/') ? item.url : item.url + '/';
      const zhUrl = zhMap[item.url] || zhMap[enUrl] || null;
      item.links = zhUrl
        ? [
            { lang: 'en', url: enUrl },
            { lang: 'zh-CN', url: zhUrl },
            { lang: 'x-default', url: 'https://www.txjs888.cn/' },
          ]
        : [
            { lang: 'en', url: enUrl },
            { lang: 'x-default', url: 'https://www.txjs888.cn/' },
          ];
      return item;
    },
  })],
  build: {
    format: 'file'
  }
});

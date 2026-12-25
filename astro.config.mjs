import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { ordinalEnglishData } from './src/content-parts/ordinal-en/plugin.js';

export default defineConfig({
  // 共有用のメタデータ（OGP・canonical）で絶対 URL を作るのに使う。
  site: 'https://alwe-logic.github.io',
  // GitHub Pages のプロジェクトサイトでは、Actions が BASE_PATH を設定します。
  base: process.env.BASE_PATH || undefined,
  integrations: [mdx()],
  vite: { plugins: [ordinalEnglishData()] },
  i18n: {
    locales: ['ja', 'en'],
    defaultLocale: 'ja',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});

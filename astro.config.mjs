import path from 'path';
import { fileURLToPath } from 'url';

import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import partytown from '@astrojs/partytown';
import icon from 'astro-icon';
import compress from 'astro-compress';
import tasks from './src/utils/tasks';

import { readingTimeRemarkPlugin, responsiveTablesRehypePlugin } from './src/utils/frontmatter.mjs';

import { ANALYTICS, SITE } from './src/utils/config.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const whenExternalScripts = (items = []) =>
  ANALYTICS.vendors.googleAnalytics.id && ANALYTICS.vendors.googleAnalytics.partytown
    ? Array.isArray(items)
      ? items.map((item) => item())
      : [items()]
    : [];

export default defineConfig({
  site: SITE.site,
  base: SITE.base,
  trailingSlash: SITE.trailingSlash ? 'always' : 'never',

  output: 'static',

  // Astro 7 defaults to 'jsx', which strips spaces between inline elements.
  compressHTML: true,

  integrations: [
    sitemap(
      {
        customPages: [
          'https://bml.kmutt.ac.th/v2/tag/publication',
          'https://bml.kmutt.ac.th/v2/terms',
          'https://bml.kmutt.ac.th/ppi',
          'https://bml.kmutt.ac.th/ppi2',
          'https://bml.kmutt.ac.th/MeRecon',
          'https://bml.kmutt.ac.th/ph-MeRecon',
          'https://bml.kmutt.ac.th/miRNAs',
          'https://bml.kmutt.ac.th/Me-lncRNAs',
          'https://bml.kmutt.ac.th/MeTRN',
          'https://bml.kmutt.ac.th/Plant-DTI'
        ],
      }
    ),
    mdx(),
    icon({
      include: {
        tabler: ['*'],
        'flat-color-icons': [
          'template',
          'gallery',
          'approval',
          'document',
          'advertising',
          'currency-exchange',
          'voice-presentation',
          'business-contact',
          'database',
          'serial-tasks',
          'org-unit',
        ],
      },
    }),

    ...whenExternalScripts(() =>
      partytown({
        config: { forward: ['dataLayer.push'] },
      })
    ),

    compress({
      CSS: true,
      HTML: {
        'html-minifier-terser': {
          removeAttributeQuotes: false,
        },
      },
      Image: false,
      JavaScript: true,
      SVG: false,
      Logger: 1,
    }),

    tasks(),
  ],

  // Astro v5: the built-in squooshImageService export was removed/changed.
  // Keep `image` config minimal to avoid build-time import errors. If you
  // need an image service, replace this with the Astro Image integration
  // recommended for Astro v5 or a custom service.
  image: {},

  markdown: {
    processor: unified({
      remarkPlugins: [readingTimeRemarkPlugin],
      rehypePlugins: [responsiveTablesRehypePlugin],
    }),
  },

  vite: {
    // Keeps vendor prefixes (e.g. -webkit-backdrop-filter) that Vite 8's CSS minifier drops by default.
    build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'] },
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '~': path.resolve(__dirname, './src'),
      },
    },
  },
});

// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/**
 * Code highlighting built on the site tokens (one accent, AA contrast on --surface).
 * @type {import('shiki').ThemeRegistration}
 */
const codeTheme = {
  name: 'yanou-dark',
  type: 'dark',
  colors: { 'editor.background': '#181B23', 'editor.foreground': '#E8EAF0' },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#A4ABBB', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.control'], settings: { foreground: '#82AAFF' } },
    { scope: ['string', 'string.quoted', 'punctuation.definition.string'], settings: { foreground: '#C8D6F7' } },
    { scope: ['entity.name.function', 'support.function', 'meta.decorator', 'punctuation.decorator'], settings: { foreground: '#E8EAF0', fontStyle: 'bold' } },
  ],
};

export default defineConfig({
  site: 'https://yanou.dev',
  output: 'static',
  devToolbar: { enabled: false },
  // Old React site URLs. On OVH, public/.htaccess answers first with real 301s;
  // these HTML redirects are a fallback for other hosts and `astro preview`.
  redirects: {
    '/about': '/a-propos/',
    '/resume': '/cv/',
    '/testimonials': '/#temoignages',
  },
  trailingSlash: 'ignore',
  markdown: {
    shikiConfig: { theme: codeTheme },
  },
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !/^\/(404|about|resume|testimonials)\/?$/.test(new URL(page).pathname),
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR', en: 'en-US' } },
    }),
  ],
});

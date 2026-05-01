import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kreee00.github.io',
  base: '/pemuda-061-website',
  i18n: {
    defaultLocale: 'ms',
    locales: ['ms', 'en', 'zh', 'ta'],
    routing: {
        prefixDefaultLocale: false
    }
  }
});

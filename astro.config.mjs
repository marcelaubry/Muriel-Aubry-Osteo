import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://www.murielaubryosteo.info',
  base: process.env.SITE_BASE ?? '/',
  output: 'static',
  trailingSlash: 'always'
});

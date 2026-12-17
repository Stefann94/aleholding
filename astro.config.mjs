import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aleholding.ro',
  build: {
    // CSS mic → inline în HTML, fără request blocant
    inlineStylesheets: 'always',
  },
});

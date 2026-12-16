import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

const base = process.env.GITHUB_ACTIONS === 'true' ? '/WRK_Sites' : '/';

export default defineConfig({
  site: 'https://yrickzc.github.io',
  base,
  integrations: [react()],
});

import { defineConfig } from 'astro/config';
import rehypeExternalLinks from 'rehype-external-links';

export default defineConfig({
  site: 'https://seitamiya.com',
  markdown: {
    rehypePlugins: [[rehypeExternalLinks, { target: '_blank', rel: [] }]],
  },
});

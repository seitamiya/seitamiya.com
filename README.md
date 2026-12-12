# seitamiya.com

Personal site of Seita Miyamoto. Built with [Astro](https://astro.build) and deployed to Cloudflare Workers (static assets).

## Development

```sh
npm install
npm run dev
```

Pushing to `main` builds and deploys via GitHub Actions (`.github/workflows/deploy.yml`). `npm run deploy` deploys manually.

## Posts

- English: `src/content/posts/en/<slug>.md` → `/posts/<slug>/`
- Japanese: `src/content/posts/ja/<slug>.md` → `/ja/posts/<slug>/`

Frontmatter: `title`, `date`, and optional `draft: true` (shown in `npm run dev`, left out of production builds).

Use the same `<slug>` for a post and its translation so the `EN / JP` switch in the footer links between them. If a post has no translation, the switch goes to the other language's home. The About page is English only.

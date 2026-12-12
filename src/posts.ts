import { getCollection } from 'astro:content';
import { locales, type Locale } from './i18n';

// Drafts show up in `astro dev` but are left out of the production build.
const visible = (p: { data: { draft: boolean } }) => import.meta.env.DEV || !p.data.draft;

// Posts live in src/content/posts/<lang>/<slug>.md, so ids look like "en/slug".
// A translation shares the same <slug> in the other language's folder.
export async function getPosts(lang: Locale) {
  const posts = await getCollection('posts', (p) => p.id.startsWith(`${lang}/`) && visible(p));
  return posts
    .map((post) => ({ post, slug: post.id.slice(lang.length + 1) }))
    .sort((a, b) => +b.post.data.date - +a.post.data.date);
}

export async function getPostPaths(lang: Locale) {
  const all = await getCollection('posts', visible);
  const ids = new Set(all.map((p) => p.id));
  return (await getPosts(lang)).map(({ post, slug }) => ({
    params: { slug },
    props: {
      post,
      slug,
      lang,
      translations: locales.filter((l) => ids.has(`${l}/${slug}`)),
    },
  }));
}

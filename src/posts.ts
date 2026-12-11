import { getCollection } from 'astro:content';
import { locales, type Locale } from './i18n';

// Posts live in src/content/posts/<lang>/<slug>.md, so ids look like "en/slug".
// A translation shares the same <slug> in the other language's folder.
export async function getPosts(lang: Locale) {
  const posts = await getCollection('posts', (p) => p.id.startsWith(`${lang}/`));
  return posts
    .map((post) => ({ post, slug: post.id.slice(lang.length + 1) }))
    .sort((a, b) => +b.post.data.date - +a.post.data.date);
}

export async function getPostPaths(lang: Locale) {
  const all = await getCollection('posts');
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

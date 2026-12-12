export const locales = ['en', 'ja'] as const;
export type Locale = (typeof locales)[number];

// English is the default and lives at the root; Japanese lives under /ja/.
export const localePrefix = (lang: Locale) => (lang === 'en' ? '' : `/${lang}`);

export const localeLabel: Record<Locale, string> = { en: 'EN', ja: 'JP' };

export const t = {
  en: {
    name: 'Seita Miyamoto',
    about: 'About',
    posts: 'Posts',
  },
  ja: {
    name: 'Seita Miyamoto',
    about: 'About',
    posts: 'Posts',
  },
} satisfies Record<Locale, Record<string, string>>;

// Map a path in one locale to the same path in another.
export function switchPath(path: string, from: Locale, to: Locale): string {
  const rest = from === 'en' ? path : path.slice(localePrefix(from).length) || '/';
  return `${localePrefix(to)}${rest}`;
}

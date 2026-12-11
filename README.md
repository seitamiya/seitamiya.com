# seitamiya.com

About Seita Miyamoto

## Languages

English is the default and is served at the root (`/`, `/about/`, `/posts/<slug>/`).
Japanese is served under `/ja/`. The `EN / JP` switch in the header links to the same page in the other language.

Posts:

- English: `src/content/posts/en/<slug>.md` → `/posts/<slug>/`
- Japanese: `src/content/posts/ja/<slug>.md` → `/ja/posts/<slug>/`

Use the same `<slug>` for a post and its translation so the switch links between them.
If a post has no translation, the switch goes to the other language's home.

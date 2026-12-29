# HEAT Project Research Compendium

An English-only documentation site built with [Fumadocs](https://fumadocs.dev) and Next.js, statically exported.

## Development

```bash
pnpm install
pnpm dev
```

Open <http://localhost:3000> to browse the docs (the root redirects to the default language page).

## Language

| Language | Path | File naming |
| --- | --- | --- |
| English (default) | `/en` | `index.mdx`, `meta.json` |

All content is written in English. Keep technical terminology in its original form.

## Build and preview

```bash
pnpm build
pnpm preview
```

Static output is written to `out/`. Search uses a static index that runs in the browser and filters results by the current language.

## Deploy to GitHub Pages

The project includes `.github/workflows/deploy.yml`, which builds and deploys to GitHub Pages on pushes to `main` or manual dispatch.

In the GitHub repository, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.

The workflow gets `NEXT_PUBLIC_BASE_PATH` and `NEXT_PUBLIC_SITE_URL` automatically from `actions/configure-pages`, supporting project pages (`/<repo>`), user/organization pages, and custom domains.

## Directory structure

| Path | Description |
| --- | --- |
| `app/[lang]` | Root layout, docs layout, and catch-all route per language |
| `app/(root)` | Root redirect page |
| `app/global-not-found.tsx` | Global 404 page (used when no route matches) |
| `app/api/search` | Static search index exported at build time (all languages) |
| `content/docs` | MDX content and `meta.json` navigation config |
| `lib/i18n.ts` | Language config (default `en`, language list `en`) |
| `lib/source.ts` | Content source and page tree |
| `lib/layout.shared.tsx` | Layout options and UI translations |
| `app/global.css` | Dark theme, orange accent, and layout styles |

# Insights publishing

Insights lives inside the marketing website. It uses the site's Next.js routes, `next-intl` locales, visual tokens, Vercel deploys, SEO helpers and test suite. A separate project would duplicate those parts without adding useful isolation.

## Architecture

- Content: `content/insights/{locale}/{slug}.mdx`
- Index: `/{locale}/insights`
- Article: `/{locale}/insights/{slug}`
- RSS: `/{locale}/insights/rss.xml`
- Loader and frontmatter checks: `src/lib/insights.ts`
- Rendering: `next-mdx-remote`, `remark-gfm` and the site's components

Content stays in Git. Pull requests provide review, history and preview deployments. No database, CMS, paid service, or runtime write access is needed.

## Publish an article

1. Copy an existing `.mdx` file in `content/insights/en`.
2. Rename it with a short, lowercase slug.
3. Add the Spanish version under `content/insights/es` with the same filename.
4. Set `status: "draft"` while writing.
5. Run `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build`.
6. Open a pull request and review its Vercel preview.
7. Set both files to `status: "published"` when approved.

A draft appears in local development and Vercel preview deployments. Draft pages use `noindex, nofollow`. Production builds exclude drafts from routes, indexes, RSS and the sitemap.

Set `INSIGHTS_INCLUDE_DRAFTS=true` only for a trusted review build outside Vercel.

## Frontmatter

```yaml
---
title: "Article title"
description: "One clear sentence used by cards and search results."
publishedAt: "2026-12-21"
updatedAt: "2026-12-22" # optional
status: "draft" # draft or published
categories:
  - Technical
  - Product insight
authors:
  - name: "Author name"
    role: "Author role" # optional
coverImage: "/assets/insights/example.webp" # optional
coverAlt: "A useful image description" # required with coverImage
---
```

The build fails when required frontmatter is missing or invalid. Dates use `YYYY-MM-DD`. Keep one translated file per locale. A missing locale is not linked as an alternate page.

## Supported content

Standard Markdown and MDX support:

- headings, lists, quotes and links;
- fenced code blocks and inline code;
- GitHub-style tables;
- local or external images;
- external references;
- the `<Callout>...</Callout>` component.

Store new local images under `public/assets/insights`. Prefer WebP or AVIF covers at 1920×1080. Keep cover files below 500 KB when possible.

MDX is trusted repository code. Every content change must pass code review. Do not paste unknown components, scripts, or raw HTML into an article.

## SEO and feeds

Each published article has:

- a locale-specific canonical URL;
- language alternates for translations that exist;
- article Open Graph and Twitter metadata;
- its cover image as the social image;
- `BlogPosting` JSON-LD;
- a sitemap entry;
- an RSS item.

The old `/engineering-blog` path redirects permanently to `/insights` in both locales.

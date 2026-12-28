# Editorial publishing

Company, Journal, Labs, and Inputs share `src/lib/institutional-content.ts`.

## Publish an article

1. Add matching `Publication` records for `en` and `es`.
2. Use one lowercase slug in both records.
3. Keep `status: "draft"` while writing.
4. Build the body from heading, paragraph, quote, list, and code blocks.
5. Review the draft through local development or Vercel Preview.
6. Add `publishedAt: "YYYY-MM-DD"` after approval.
7. Set both records to `status: "published"`.
8. Set `featured: true` only when Company should select it.

Supported categories include Founder Letters, Perspectives, Engineering, Research Notes, Field Notes, and Company Updates.

## Manage a research project

Add matching `ResearchProject` records for `en` and `es`. One project keeps one slug and experiment ID.

Required fields include its ID, title, description, research direction, question, maturity, status, architecture, method, findings, limits, applications, updates, and related articles.

Maturity values are `exploration`, `experimental`, `pilot`, `production`, and `concluded`. Change them only when evidence supports the new state.

Add dated updates to the same project. Do not create another ID for each publication.

## Curate Inputs

Add only approved entries to `culturalInputs`.

Each entry supports title, creator, type, URL, year, image, image text, note, contributor, date added, featured state, and visibility.

Company shows at most six entries marked both `featured` and `visible`. Production hides the section while none exist. Local and Preview builds show an editor note.

## Draft safety

Drafts appear only in local development, Vercel Preview, or a trusted build with `CONTENT_INCLUDE_DRAFTS=true`.

Production excludes drafts from static routes, indexes, Company selections, RSS, sitemap, and `llms.txt`. Draft pages use `noindex, nofollow`.

## Review steps

1. Update both languages.
2. Keep work in draft.
3. Run tests, type-check, lint, and build.
4. Review desktop and mobile Preview pages.
5. Complete founder and translation review.
6. Publish both locale records together.

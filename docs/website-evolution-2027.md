# Website Evolution 2027

## Repository audit

- The site uses Next.js 16 App Router routes under `src/app/[locale]`.
- English and Spanish use `next-intl` and the exact-string catalog in `src/i18n/es.json`.
- Main already includes the editorial homepage and Platform pages for Ontology, Operations, Intelligence, Applications, and Pricing.
- Company and Manifesto already existed. Manifesto stays unchanged at its public URL.
- Metadata, sitemap, analytics, booking events, navigation, and responsive layout are shared.
- The repository had no active publishing system on Main.
- Tests use Node's test runner. Node 24 is required by the current test command.

## Implementation decisions

- Keep Main's commercial homepage and section order.
- Add one small institutional section before the final call-to-action.
- Use typed TypeScript records for Journal, Labs, and Inputs.
- Add no CMS, database, service, or package.
- Keep one canonical record for each publication and research project.
- Hide draft routes from production with `dynamicParams = false`.
- Exclude drafts from Journal, Company, RSS, sitemap, and `llms.txt`.
- Keep Inputs inside Company and hide it in production while empty.
- Redirect Engineering Blog to Journal.

## Assumptions

- `en` and `es` remain the supported locales.
- Git pull requests and Vercel Preview remain the review path.
- No research project is public at launch.
- The founder letter stays unpublished until founder approval.
- Inputs stays hidden until approved entries exist.

## Founder review checklist

- Approve Company claims and Mexico wording.
- Confirm the six Labs directions.
- Write and approve the 2027 founder letter.
- Pick any Company featured writing.
- Approve each Inputs entry and note.
- Review English and Spanish copy.
- Check desktop and mobile previews.
- Confirm no draft appears in production discovery.
- Approve production deployment separately in January 2027.

## Open decisions

- Which writing should Company feature first?
- Which Inputs entries are approved?
- Which project should receive `EXP-001`?
- Should Journal later become a top-level desktop link?

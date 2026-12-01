# Internationalisation and regional SEO

## First-wave locales

| Locale | Target markets | hreflang |
|---|---|---|
| English | United States, United Kingdom, global default | en-US, en-GB, x-default |
| Italian | Italy, Italian-speaking Switzerland | it-IT, it-CH |
| German | Germany, Austria, German-speaking Switzerland | de-DE, de-AT, de-CH |
| French | France, Belgium, French-speaking Switzerland, Luxembourg | fr-FR, fr-BE, fr-CH, fr-LU |
| Arabic | Deferred to a later wave | Not published |

German and French regional variants share one language edition initially. Create country-specific variants only when search demand, local terminology, legal requirements or conversion data justify a distinct edition. Arabic is deliberately deferred: `/ar` redirects to the English equivalent and is not offered in the language switcher.

## Architecture

- English remains the canonical source language.
- Active locale prefixes are /it, /de and /fr. Arabic routing remains reserved but disabled.
- Core commercial routes use localized slugs. Listing reference IDs and article identifiers remain stable.
- LocaleLink localizes internal links. LanguageSwitcher preserves the current page when switching languages.
- The root layout sets the correct document language for each active locale.
- The server translation tree translates page copy and display props without changing identifiers, query values, confidential inventory records or external URLs.
- localizedPageMetadata emits localized canonical URLs, Open Graph metadata and reciprocal hreflang alternates.
- Sitemap entries and hreflang alternates are emitted only for locales with a complete catalog and approved native-language review.
- Organization structured data lists the first-wave service markets and available languages.

## Generate the translation catalog

The repository contains hand-reviewed translations for core commercial UI (`src/lib/i18n.ts`). The rest of the source copy is translated by Claude translator agents — one Haiku agent per language, orchestrated by an Opus session — and committed to `src/i18n/catalog.generated.ts`. No translation API key or third-party translation service is involved. The full procedure is in `.claude/i18n/RUNBOOK.md`.

1. `npm run i18n:extract -- --locale de --scope pilot|all` writes the phrases that still need translating into batches under `translation-work/de/` (not committed). Private inventory records, research candidates, source references and admin screens are never extracted.
2. The orchestrator runs the `translator-de` agent (or `translator-it`, `translator-fr`) on each batch; it writes `out-NNN.json` next to the batch.
3. `npm run i18n:apply -- --locale de` merges the batches into the catalog. A batch with a missing, unknown or empty id is rejected whole.
4. `npm run i18n:qa` checks every translation: protected names and OMY codes, numbers, glossary terms, HTML entities and untranslated long phrases. `--complete` also requires full coverage and is the gate before release.
5. The orchestrator reviews legal, tax/VAT, contract, title and CTA copy plus a sample of the rest, then commits.
6. Read `docs/YACHT_TRANSLATION_GLOSSARY.md` and review legal, finance, privacy, brokerage and yacht-technical terminology with native reviewers.
7. Do not change a locale to approved in `src/i18n/review-status.ts` until its complete native-language review is signed off.

Localized routes remain noindex and are excluded from hreflang and XML sitemaps until both the complete catalog exists and native-language review is approved. Machine translation and automated terminology checks are not a substitute for native review.

The `Translation QA` GitHub workflow re-runs the checks on every pull request that touches source copy or the pipeline. It needs no secrets and never commits.

## Release QA by locale

- **Italian:** native terminology for yacht brokerage, private mandates, shipyards, refits and buyer qualification; test Italy and Italian-speaking Switzerland.
- **German:** verify formal address (Sie), compound nouns, yacht brokerage terms and regional spelling for DE/AT/CH.
- **French:** verify formal address (vous), nautical vocabulary and FR/BE/CH/LU terminology.
- **Arabic:** deferred. Do not expose or index Arabic routes in this release.

For every locale, verify:
- Every public route loads and every internal navigation link remains in the same locale.
- Canonical URL, hreflang, Open Graph locale and document lang are correct.
- Only locales marked approved in `src/i18n/review-status.ts` appear in the sitemap and reciprocal hreflang alternates.
- Titles and descriptions are unique and fit search snippets.
- Forms preserve English internal enum values while showing localized labels.
- Search/filter behavior, validation, success states and email notifications remain unchanged.
- Confidential inventory fields remain masked and no private identifiers leak into page HTML, JSON-LD or metadata.
- No untranslated English remains in key conversion paths unless it is a proper noun, technical term or deliberate brand wording.

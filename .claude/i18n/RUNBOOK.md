# Localisation runbook — agent translation

How an orchestrating session (Opus) translates OffMarketYacht copy with the
`translator-it`, `translator-de` and `translator-fr` Haiku agents
(`.claude/agents/translator-*.md`). Read `docs/INTERNATIONALIZATION.md` and
`docs/YACHT_TRANSLATION_GLOSSARY.md` first.

## Rules that do not bend
- Only phrases produced by `npm run i18n:extract` are ever sent to an agent.
  Never hand an agent `src/data/opportunities.ts`, `src/data/research-candidates.ts`,
  `src/data/sources.ts`, admin screens, lead data or anything confidential.
- At most three translator agents run at once (AOGE governance). One agent
  call = one batch file. Retry a rejected batch once; if it fails again,
  translate that batch yourself or leave it for the next run.
- Every locale stays `draft` in `src/i18n/review-status.ts` (noindex, no
  hreflang, no sitemap) until the catalog is complete **and** a native speaker
  has approved it. Agents and this runbook never flip a locale to `approved`.
- Work on the localisation branch and its pull request. Never merge.

## Steps
1. **Extract** — `npm run i18n:extract -- --locale <it|de|fr> --scope <pilot|all>`.
   Incremental: phrases already in the catalog are skipped (`--force` re-does them).
2. **Translate** — for each `translation-work/<locale>/batch-NNN.json`, run the
   `translator-<locale>` agent with the batch path. Run up to three batches in
   parallel (one per locale, or three batches of one locale).
3. **Apply** — `npm run i18n:apply -- --locale <locale>`. Rejected batches are
   listed; re-run the agent for those only, then apply again.
4. **QA** — `npm run i18n:qa`. Fix every reported problem with a correction
   in `translation-work/<locale>/review.json` (`{ "<English source>": "<fix>" }`)
   and re-apply; never edit the catalog by hand. The glossary check tolerates
   inflection; placeholders, numbers, protected names and OMY codes must match.
5. **Orchestrator review** (Opus, not delegated). Read and correct:
   - every phrase whose context is `src/app/terms`, `src/app/privacy`, a form
     (`src/components/forms`, `src/lib/leads.ts`, `src/lib/intake`), or a page
     title / meta description;
   - every phrase mentioning tax, VAT, duty, deposit, escrow, contract,
     availability or confidentiality;
   - a random 10 % of the rest.
   Record corrections in `review.json` (applied last, so they always win),
   re-apply and re-run QA. Then render `/<locale>/…` with `next start` and
   check that every page returns 200 and that no source copy is left in English.
6. **Verify** — `npm run verify`, then commit the catalog
   (`src/i18n/catalog.generated.ts`) with a message stating the locale, scope,
   phrase count and QA result. `translation-work/` is never committed.
7. **Report** — coverage per locale (from `i18n:qa`), batches rejected and
   retried, and the list of phrases the native reviewer should look at first.

## Pilot (German)
`npm run i18n:extract -- --locale de --scope pilot` covers the site shell,
navigation, footer, all forms and validation messages, the homepage, the
marketplace and listing pages, request-private-access, sell-your-yacht-privately
and contact (about 580 phrases, five batches). After the pilot, a German
reader reviews the result on the `/de` preview before the full run.

## For developers: sentences with data
A user-facing sentence that contains dynamic data must be written with
`tpl("Why this {yacht} matters", { yacht })` from `@/lib/i18n`, not a template
literal or JSX split around a variable. The extractor collects the whole
template, translators keep the `{placeholders}`, and `t()` matches the rendered
sentence back to it. A template must contain literal words; a bare
`"{reference}"` is ignored.

## Pilot log
- 2026-12: German pilot, 578 phrases (6 batches incl. one template batch),
  22 orchestrator corrections, QA clean. Known gaps: listing H1/title strings
  and listing descriptions stay English (data, not yet templated/extractable).

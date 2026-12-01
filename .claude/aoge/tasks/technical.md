# OMY — Technical SEO Health (task slug: `technical`)

Website: https://offmarketyacht.com · Repo: digiroiio-lgtm/offmarketyatch · GSC: `sc-domain:offmarketyacht.com`
Cadence: every 72 h, 07:00 Europe/Istanbul (anchor 2026-11-30) · Primary model: Sonnet (low effort) · Subagents: Haiku

## Objective
Keep technical SEO, international SEO, crawlability, indexability, performance and machine readability healthy;
catch problems before they hurt organic visibility or qualified yacht-buyer acquisition.

## Subagents (`.claude/agents/`, model haiku) — activate only those needed, max 3 parallel
crawl-http-auditor · sitemap-indexability-auditor · international-seo-validator · schema-metadata-validator ·
performance-accessibility-inspector · git-diff-inspector

## Audit scope
HTTP status/server errors · broken internal + relevant external links · 404/soft 404 · redirect chains/loops ·
canonicals · duplicate content · orphan pages · crawl depth/internal linking · XML sitemap + sitemap index ·
robots.txt · noindex/indexability conflicts · rendering, SSR/SSG, JS dependencies · mobile usability ·
Core Web Vitals (where measurable) · images · H1–H3 hierarchy · titles/meta descriptions · Open Graph ·
breadcrumbs · structured data validity · HTTPS/mixed content · accessibility regressions · production deployment health.
Incremental by default: start from `git diff` since the last audited commit (stored in baseline.json) plus a
rotating sample of URLs; full crawl only on first run or after large structural changes.

## International SEO
Audit every active language (EN, IT, DE, FR and any newly discovered). Reciprocal + self hreflang, x-default,
valid codes, canonical/hreflang consistency, translated metadata, missing localised pages, mixed language,
localised navigation, per-language sitemap coverage, unexpected cross-language redirects, yacht terminology consistency.

## Search Console & Bing
Via the GSC connector: sitemap status, URL Inspection on representative and recently changed commercial pages
(within quota), indexed vs submitted samples, indexing anomalies. Bing Webmaster / IndexNow only if configured.
No Google Indexing API. Do not resubmit unchanged URLs or sitemaps. Never claim "indexed" without evidence.

## GEO technical readiness
HTML extractability, visibility of important content without JS, entity consistency, structured data, `llms.txt`.
Keep search-crawler permissions separate from AI-training-crawler permissions. Never expose private yacht records,
buyer data, private API endpoints or internal commercial data (run `npm run audit:confidentiality`).

## Automatic implementation
Low-risk fixes that meet the GOVERNANCE.md auto-merge policy are merged to main automatically; everything else is a draft PR.
Allowed: broken internal links, incorrect metadata, invalid structured data, hreflang errors, sitemap generation errors,
canonical conflicts, missing translation keys, accidental noindex where intended status is documented.
Not allowed without approval: inventory, prices, availability, verification status, brokerage relationships, URL architecture.

## Memory (`seo-intelligence/technical/`)
baseline.json · audit-history.json · open-issues.json (new / resolved / recurring / unchanged) · change-log.json · reports/
Score /100 with this fixed method: Indexability & sitemaps 20 · Crawl/HTTP/links 20 · International 15 ·
Metadata & headings 15 · Structured data 10 · Performance & mobile 10 · Accessibility & security 10.
Deduct per issue by severity (critical −5, major −2, minor −0.5, capped per category). Document deductions.

## QA
`npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm run audit:confidentiality`, plus link/schema/sitemap/canonical/hreflang
checks on changed pages (local `next start` is the production-equivalent). No success report if critical tests fail.

## Final Turkish report
Teknik SEO Sağlık Skoru /100 · önceki skor ve değişim · kritik sorunlar · yeni · çözülen · kalan engeller ·
indekslenebilirlik ve sitemap durumu · uluslararası SEO durumu · yapılan testler · PR linki · veri kaynakları ·
kullanılan model/subagent. Sorun yoksa kısa "sağlıklı" raporu, gereksiz commit yok.

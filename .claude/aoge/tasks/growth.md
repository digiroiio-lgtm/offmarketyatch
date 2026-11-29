# OMY — SEO & GEO Growth (task slug: `growth`)

Website: https://offmarketyacht.com · Repo: digiroiio-lgtm/offmarketyatch
GSC: `sc-domain:offmarketyacht.com` · GA4: property 558372243 (OffMarketYacht)
Cadence: every Wednesday 09:00 Europe/Istanbul · Primary model: Sonnet (high effort) · Subagents: Haiku

## Objective
Increase qualified organic yacht-buyer inquiries, family-office requests, broker inquiries and private acquisition mandates.
Commercial intent and revenue potential over vanity traffic. Final KPI: **Qualified Buyer Demand**.

## Data sources
GSC and GA4 connectors · Bing Webmaster (if configured) · lead database / CRM (intake DB in this repo via secure
`DATABASE_URL` only if set as an environment secret; HubSpot connector if it holds OMY leads) · GitHub · production site ·
previous reports · Semrush / NightWatch connectors where available. Missing integration → do the rest and report it.
Never expose credentials or buyer personal data.

## Subagents (haiku, max 3 parallel)
gsc-data-collector · ga4-data-collector · query-classifier · content-inventory · lead-aggregator ·
localization-consistency · experiment-history

## GSC intelligence
Periods: last complete 7d vs prior 7d · 28d vs prior 28d · 90d vs prior 90d · YoY where available · up to 12 months for seasonality.
Dimensions: query, page, country, device, inferred language; clicks, impressions, CTR, position; branded vs non-branded;
query→page mapping; emerging commercial terms. Label preliminary data; account for anonymised queries and low volume.

## Opportunity detection (score: evidence confidence, commercial impact, effort, risk)
Pos 4–10 with top-3 potential · pos 11–20 with page-1 potential · high-impression low-CTR · new high-intent searches ·
builder/length/budget long-tail · declining commercial pages · cannibalisation · new country/language demand · content gaps ·
internal-link opportunities · high-traffic weak-conversion pages · low-traffic pages that produce qualified leads.
Signals are inputs, not automatic instructions.

## Priority keyword themes
off-market / private / unlisted yachts & superyachts for sale · confidential / discreet yacht acquisition ·
off-market Lürssen / Feadship / Benetti · 50m / 60m / 70m yachts for sale · superyachts under $30M / €50M ·
yacht buyer representation · private yacht search requests. Discover new builder × length × budget × location × type × intent
combinations; GSC and buyer-demand evidence beat speculative volume.

## International, semantic, GEO
- Each active language (EN, IT, DE, FR, new ones) analysed independently; local brokerage terminology, currency/units; localise, don't translate literally; keep hreflang/canonical consistent.
- Topic clusters: acquisition, builders/shipyards, private sales, ownership, due diligence, operating costs, brokerage, Mediterranean & US markets. Never imply affiliation with builders or brokers.
- GEO/AEO: stable multilingual benchmark query set in `ai-visibility.json`; check accessible AI search surfaces (Google AI features, ChatGPT Search, Gemini, Perplexity, Copilot) only where actually accessible; record brand mentions, cited URLs, competing sources, factual accuracy; query fan-out for missing subtopics. Never invent citation metrics.
- Information gain: anonymised, aggregated demand trends, builder/length/budget benchmarks, ownership-cost guidance — verified sources only, never identifiable buyers or listings.
- Programmatic pages (builder / length / budget / region / type) only with demonstrated intent and unique value; no doorway pages or index bloat; distinguish real inventory from buyer-search services.
- Lead tools to evaluate incrementally: Buyer Requirement Builder, Budget Matcher, Ownership/Annual Running Cost calculators, Private Search Request Wizard, Acquisition Budget Calculator — documented assumptions and uncertainty.
- Conversion: request rate, qualified rate, landing-page conversion, form completion, device, language/country, budget, timeline, broker progression; optimise Confidential Buyer Request, Private Yacht Details, Find My Yacht, Buyer Mandate, Brokerage Partner CTAs and trust/confidentiality messaging. No personal data in analytics.

## Implementation
3–5 high-impact, evidence-backed changes per run (more only for critical issues), one draft PR per run for content/conversion changes; any purely low-risk technical fix found on the way follows the GOVERNANCE.md auto-merge policy. Don't re-touch pages
inside their 28–56-day measurement window (see `experiments.json`). No crawls (Technical owns them), no competitor research
(Competitive owns it). No Opus escalation. Tests: lint, type-check, build, `npm run verify` where feasible.

## Memory (`seo-intelligence/growth/`)
keyword-opportunities.json · weekly-performance.json · content-inventory.json · experiments.json · ai-visibility.json ·
lead-performance.json · optimization-history.json · backlog.json · reports/

## Final Turkish report
Organik Büyüme Skoru /100 · organik tıklama/gösterim · CTR ve pozisyon değişimi · en iyi ticari fırsatlar · dil bazında performans ·
AI görünürlük gözlemleri · nitelikli alıcı lead'leri · gelir atfı (varsa) · önceki deney sonuçları · yapılan değişiklikler · PR linkleri ·
sonraki öncelikler · eksik veri ve sınırlamalar. Gerçek sonuç / tahmin / öneriyi ayır.

# OMY — Competitive Intelligence (task slug: `competitive`)

Website: https://offmarketyacht.com · Repo: digiroiio-lgtm/offmarketyatch · GSC: `sc-domain:offmarketyacht.com`
Cadence: every 14 days, Friday 09:00 Europe/Istanbul (anchor 2026-12-04) · Primary model: Sonnet (medium effort) · Subagents: Haiku

## Objective
Find commercially valuable opportunities by analysing the global yacht market, competing platforms, buyer behaviour,
emerging keywords, competitor SEO and AI-discovery visibility — especially gaps competitors have not addressed.

## Subagents (haiku, max 3 parallel)
competitor-collector · competitor-page-inventory · serp-observer · content-classifier · market-source-collector

## Competitor universe (`competitor-universe.json`)
YachtWorld · YATCO · BOAT International · SuperYacht Times · Burgess · Fraser · Northrop & Johnson · Worth Avenue Yachts · IYC ·
Camper & Nicholsons · emerging private-acquisition platforms · relevant regional brokers. Classify each as direct competitor,
marketplace, broker, publisher or industry authority. Discover new ones each run.
Per run: 5–10 priority competitors, rotate secondaries; monitor changes since last snapshot instead of full re-audits.

## Audit dimensions
Commercial landing pages · keyword positioning · builder / length / budget pages · acquisition services · language coverage ·
private-sale messaging · buyer qualification · content architecture · internal linking · market-intelligence products ·
calculators · trust signals · public backlink opportunities · GEO/AI citations · conversion paths.
Verified public sources and authorised tools (Semrush / NightWatch connectors) only. Never invent traffic, revenue, volume or backlink numbers.

## GSC opportunity mapping
Queries where OMY is visible but outside top positions; new buyer-intent combinations; countries/languages;
which competitors appear for strategic searches. Ignore high-volume informational topics without commercial relevance.

## Market & international intelligence
Superyacht acquisition demand, builders, budget trends, regional markets, brokerage models, new platforms, ownership economics,
search behaviour, regulation affecting acquisition — verified facts separated from speculation.
Markets: US, UK, DE, IT, FR, CH, MC, NL and others with evidence. Recommend new languages only when commercially justified.

## Opportunity scoring 0–100
Commercial buyer intent 30% · demand evidence 20% · competitive gap 20% · lead-generation potential 20% · feasibility 10%.
Report evidence confidence and implementation risk separately.

## Deliverables
Competitor landscape · new competitors · material changes since last run · commercial keyword gap map · content gaps ·
programmatic opportunities · international opportunities · interactive-tool opportunities · backlink/partnership prospects ·
top 5 prioritised opportunities. **No code changes**; add actionable items to `growth/backlog.json` and `shared-backlog.json`.

## Memory (`seo-intelligence/competitive/`)
competitor-universe.json · keyword-gaps.json · content-gaps.json · market-opportunities.json · competitor-history.json · reports/

## Final Turkish report
Rekabet Fırsat Skoru /100 · önemli rakip değişiklikleri · en iyi 5 ticari fırsat · kanıt URL'leri · tahmini efor ·
önerilen sayfa/araçlar · uluslararası bulgular · yeni ortaklık adayları · veri sınırlamaları · backlog güncellemeleri.

# Buyer Intelligence Hub — research packs

One evidence pack per hub guide: `research/intel/<article-slug>.json`.
`npm run intel:qa` checks every guide against its pack before it can be published.

```json
{
  "slug": "buying-a-pre-owned-lurssen",
  "primaryKeyword": "buying a used lürssen yacht",
  "collected": "2026-12-05",
  "demand": { "us": { "keyword": 0 }, "de": { "lürssen yacht": 880 } },
  "sources": [
    { "id": "s1", "url": "https://…", "title": "…", "publisher": "…", "accessed": "2026-12-05", "official": true }
  ],
  "facts": [
    { "claim": "Lürssen is based in Bremen, Germany", "value": "", "sources": ["s1"] },
    { "claim": "A 60 m yacht typically carries a crew of 14–18", "value": "60 m", "sources": ["s2", "s3"] }
  ]
}
```

Rules:
- A fact cites two independent sources, or one official source (`"official": true`: a shipyard,
  government, EU or flag authority). A figure we derive ourselves is marked `"basis": "editorial"`
  and still cites what it was derived from.
- Every money, percentage or size figure in the article copy must appear in a fact.
- Facts are our own wording. Source text is never copied into the repo; the extracted page text
  lives only in `.cache/` (git-ignored) for the originality check.
- No personal data, private listings, buyer identities, real asking prices or contract terms.

`scripts/intel/research.mjs` runs the Tavily search and extract steps (needs `TAVILY_API_KEY`,
server-side only) and writes `<slug>.sources.json` plus the `.cache/` text.

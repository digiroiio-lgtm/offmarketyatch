/**
 * Tavily research step for a Buyer Intelligence Hub guide. Offline only: it
 * runs on a workstation or in CI, never inside the website, so the API key
 * never reaches Vercel or a browser.
 *
 *   TAVILY_API_KEY=... node scripts/intel/research.mjs <slug> "<query>" [--domains a.com,b.com] [--max 8]
 *
 * Writes:
 *  - research/intel/<slug>.sources.json  candidate sources (URL, title, publisher, date) — committed
 *  - research/intel/.cache/<slug>/*.txt  extracted page text for the originality check — never committed
 *
 * The evidence pack research/intel/<slug>.json (facts, each citing sources) is
 * written by the editor from these, and checked by `npm run intel:qa`.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const API = "https://api.tavily.com";

const [slug, query] = process.argv.slice(2);
const flag = (name) => {
  const i = process.argv.indexOf("--" + name);
  return i > -1 ? process.argv[i + 1] : undefined;
};
if (!slug || !query || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Usage: node scripts/intel/research.mjs <slug> "<query>" [--domains a.com,b.com] [--max 8]');
  process.exit(2);
}
const key = process.env.TAVILY_API_KEY;
if (!key) {
  console.error("TAVILY_API_KEY is not set. Add it as a server-side environment secret; never commit it.");
  process.exit(2);
}

async function call(endpoint, body) {
  const res = await fetch(`${API}/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Tavily ${endpoint}: HTTP ${res.status}`);
  return res.json();
}

const domains = flag("domains")?.split(",").filter(Boolean);
const search = await call("search", {
  query,
  search_depth: "advanced",
  max_results: Number(flag("max") ?? 8),
  ...(domains ? { include_domains: domains } : {}),
});

const sources = search.results.map((r, i) => ({
  id: `s${i + 1}`,
  url: r.url,
  title: r.title,
  publisher: new URL(r.url).hostname.replace(/^www\./, ""),
  published: r.published_date ?? null,
  accessed: new Date().toISOString().slice(0, 10),
  score: r.score,
}));

const extract = await call("extract", { urls: sources.map((s) => s.url) });
const cacheDir = path.join(ROOT, "research", "intel", ".cache", slug);
fs.mkdirSync(cacheDir, { recursive: true });
for (const page of extract.results ?? []) {
  const source = sources.find((s) => s.url === page.url);
  if (source) fs.writeFileSync(path.join(cacheDir, `${source.id}.txt`), page.raw_content ?? "");
}

fs.writeFileSync(
  path.join(ROOT, "research", "intel", `${slug}.sources.json`),
  JSON.stringify({ slug, query, collected: new Date().toISOString(), sources }, null, 2) + "\n"
);
console.log(`${slug}: ${sources.length} sources, ${(extract.results ?? []).length} extracted, ${(extract.failed_results ?? []).length} failed.`);

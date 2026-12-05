/**
 * Quality gate for Buyer Intelligence Hub guides — every article that declares
 * a `primaryKeyword`. An article that fails here is not published.
 *
 *   npm run intel:qa                # all hub guides
 *   npm run intel:qa -- <slug> ...  # only these
 *
 * Checks:
 *  - metadata: title <= 60 chars, meta description 110–160, key takeaway present
 *  - structure: >= 4 sections, >= 4 FAQs, >= 2 commercial internal links, CTA, Sources
 *  - claims: no availability, exclusivity or sale claims (masked profiles are not offers)
 *  - cannibalisation: primary keyword not shared with, or near-identical to, another page
 *  - evidence: research/intel/<slug>.json exists; every fact cites a source; every
 *    money, percentage or size figure in the copy appears in the evidence pack
 *  - originality: no 8-word sequence overlap above 5% with the cached source text
 *    (research/intel/.cache/<slug>/, never committed)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ALIAS = path.join(ROOT, "scripts", "lib", "ts-alias.mjs");

// Re-run under the TypeScript loader when started as plain `node`.
if (!process.execArgv.some((arg) => arg.includes("ts-alias"))) {
  const { spawnSync } = await import("node:child_process");
  const run = spawnSync(
    process.execPath,
    ["--import", ALIAS, "--experimental-strip-types", "--no-warnings", fileURLToPath(import.meta.url), ...process.argv.slice(2)],
    { stdio: "inherit" }
  );
  process.exit(run.status ?? 1);
}

const { ALL_ARTICLES } = await import(path.join(ROOT, "src/data/articles.ts"));
const { LANDING_PAGES } = await import(path.join(ROOT, "src/data/landing/index.ts"));

const only = process.argv.slice(2).filter((arg) => !arg.startsWith("-"));
const guides = ALL_ARTICLES.filter((a) => a.primaryKeyword && (only.length === 0 || only.includes(a.slug)));

const TITLE_MAX = 60;
const OVERLAP_N = 8;
const OVERLAP_MAX = 0.05;

/** Wording that would turn a masked profile or a guide into an offer. */
const BANNED = [
  /\b(?:currently|now) (?:for sale|available|listed)\b/i,
  /\bavailable (?:now|today|immediately)\b/i,
  /\bexclusive access\b/i,
  /\bguaranteed?\b/i,
  /\bbest price\b/i,
  /\bbelow market (?:value|price)\b/i,
  /\bPUBLIC MARKET\b/,
  /\bVERIFIED OFF-MARKET\b/,
  /\bwe have (?:a|the|several|many)\b[^.]{0,40}\b(?:for sale|available|listed)\b/i,
];

const words = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
const STOP = new Set(["a", "an", "the", "for", "to", "of", "in", "and", "how", "your", "yacht", "yachts", "buy", "buying", "sale"]);
const stems = (text) => new Set(words(text).filter((w) => !STOP.has(w)).map((w) => w.replace(/s$/, "")));
function similarity(a, b) {
  const x = stems(a);
  const y = stems(b);
  if (!x.size || !y.size) return 0;
  let shared = 0;
  for (const w of x) if (y.has(w)) shared++;
  return shared / new Set([...x, ...y]).size;
}

/** Every visible text string in an article. */
function copyOf(article) {
  return [
    article.title,
    article.metaTitle,
    article.metaDescription,
    article.standfirst,
    article.keyTakeaway ?? "",
    ...article.intro,
    ...article.answers.flatMap((x) => [x.question, x.answer]),
    ...article.sections.flatMap((s) => [
      s.heading,
      ...s.paragraphs,
      ...(s.bullets ?? []),
      ...(s.table ? [...s.table.columns, ...s.table.rows.flat(), s.table.caption, s.table.note ?? ""] : []),
    ]),
    ...article.faqs.flatMap((x) => [x.question, x.answer]),
    article.cta?.title ?? "",
    article.cta?.body ?? "",
  ].join("\n");
}

/** Money, percentage and size figures, normalised ("$5M", "10%", "40 m", "130 ft"). */
function figuresIn(text) {
  const out = new Set();
  for (const m of text.matchAll(/[$€£]\s?\d[\d,.]*\s?(?:[MBK]\b|million|billion)?/gi)) out.add(m[0].replace(/[\s,]/g, "").toLowerCase());
  for (const m of text.matchAll(/\d[\d,.]*\s?%/g)) out.add(m[0].replace(/[\s,]/g, ""));
  for (const m of text.matchAll(/\d[\d,.]*\s?(?:ft|feet|foot|m|metres|meters|metre)\b/gi)) {
    out.add(m[0].replace(/[\s,]/g, "").toLowerCase().replace(/feet|foot/, "ft").replace(/metres|meters|metre/, "m"));
  }
  return out;
}

function ngrams(text, n) {
  const w = words(text);
  const set = new Set();
  for (let i = 0; i + n <= w.length; i++) set.add(w.slice(i, i + n).join(" "));
  return set;
}

// Every other page's primary target: hub guides' keywords, landing titles, article titles.
const otherTargets = [
  ...LANDING_PAGES.map((p) => ({ path: "/" + p.slug, target: p.title.split("|")[0] })),
  ...ALL_ARTICLES.map((a) => ({
    path: "/private-market-intelligence/" + a.slug,
    target: a.primaryKeyword ?? a.metaTitle.split(/[|:?]/)[0],
  })),
];

let failed = 0;
for (const article of guides) {
  const errors = [];
  const warnings = [];
  const ownPath = "/private-market-intelligence/" + article.slug;
  const copy = copyOf(article);

  if (article.metaTitle.length > TITLE_MAX) errors.push(`title ${article.metaTitle.length} > ${TITLE_MAX}`);
  const d = article.metaDescription.length;
  if (d < 110 || d > 160) errors.push(`meta description ${d} chars (110–160)`);
  if (!article.keyTakeaway) errors.push("no key takeaway");
  if (article.sections.length < 4) errors.push(`${article.sections.length} sections (< 4)`);
  if (article.faqs.length < 4) errors.push(`${article.faqs.length} FAQs (< 4)`);
  const commercial = article.inventoryLinks.filter((l) => l.href !== "/request-private-access");
  if (commercial.length < 2) errors.push(`${commercial.length} commercial internal links (< 2)`);
  if (!article.cta) errors.push("no buyer-intent CTA");
  if (!article.sources?.links?.length) errors.push("no Sources links");
  if (!article.primaryKeyword.trim()) errors.push("empty primary keyword");

  for (const pattern of BANNED) {
    const hit = copy.match(pattern);
    if (hit) errors.push(`banned claim: "${hit[0]}"`);
  }

  for (const other of otherTargets) {
    if (other.path === ownPath) continue;
    const score = similarity(article.primaryKeyword, other.target);
    if (score >= 0.8) errors.push(`keyword "${article.primaryKeyword}" collides with ${other.path} ("${other.target.trim()}")`);
  }

  const packFile = path.join(ROOT, "research", "intel", `${article.slug}.json`);
  if (!fs.existsSync(packFile)) {
    errors.push("no evidence pack research/intel/" + article.slug + ".json");
  } else {
    const pack = JSON.parse(fs.readFileSync(packFile, "utf8"));
    const sourceIds = new Set(pack.sources.map((s) => s.id));
    const official = new Set(pack.sources.filter((s) => s.official).map((s) => s.id));
    for (const fact of pack.facts) {
      const cited = (fact.sources ?? []).filter((id) => sourceIds.has(id));
      if (cited.length === 0) errors.push(`fact without source: "${fact.claim}"`);
      else if (cited.length < 2 && !cited.some((id) => official.has(id)) && fact.basis !== "editorial") {
        errors.push(`fact needs a second independent or an official source: "${fact.claim}"`);
      }
    }
    const backed = figuresIn(pack.facts.map((f) => `${f.claim} ${f.value ?? ""}`).join("\n"));
    for (const figure of figuresIn(copy)) {
      if (!backed.has(figure)) errors.push(`figure "${figure}" is not in the evidence pack`);
    }
  }

  const cacheDir = path.join(ROOT, "research", "intel", ".cache", article.slug);
  if (fs.existsSync(cacheDir)) {
    const ours = ngrams(copy, OVERLAP_N);
    for (const file of fs.readdirSync(cacheDir)) {
      const theirs = ngrams(fs.readFileSync(path.join(cacheDir, file), "utf8"), OVERLAP_N);
      let shared = 0;
      for (const g of ours) if (theirs.has(g)) shared++;
      const ratio = ours.size ? shared / ours.size : 0;
      if (ratio > OVERLAP_MAX) errors.push(`copy overlaps ${file} by ${(ratio * 100).toFixed(1)}% (max ${OVERLAP_MAX * 100}%)`);
    }
  } else {
    warnings.push("no cached source text, originality not checked");
  }

  const label = `${article.status === "draft" ? "[draft] " : ""}${article.slug}`;
  if (errors.length) {
    failed++;
    console.log(`✗ ${label}`);
    for (const e of errors) console.log("    - " + e);
  } else {
    console.log(`✓ ${label}`);
  }
  for (const w of warnings) console.log("    ! " + w);
}

console.log(`\n${guides.length} hub guides checked, ${failed} failed.`);
process.exit(failed ? 1 : 0);

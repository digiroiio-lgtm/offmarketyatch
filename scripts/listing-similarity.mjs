/**
 * How alike the built listing pages are. Reads the prerendered HTML after
 * `next build`, takes the visible text of <main>, and compares every pair of
 * listings by 5-word shingles (Jaccard). Search engines skip pages that say
 * nothing new, so the highest pairwise score per listing is the number to
 * bring down.
 *
 *   node scripts/listing-similarity.mjs          # summary + worst pairs
 *   node scripts/listing-similarity.mjs --json   # machine-readable
 */
import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), ".next", "server", "app", "off-market-yachts");
const files = fs.readdirSync(DIR).filter((name) => /^omy-\d+\.html$/.test(name)).sort();
if (!files.length) throw new Error("No built listing pages. Run `npm run build` first.");

function mainText(html) {
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  return main
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .toLowerCase()
    .replace(/omy-\d+/g, "omy")
    .replace(/[^a-z0-9$–\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function shingles(words, size = 5) {
  const set = new Set();
  for (let i = 0; i + size <= words.length; i += 1) set.add(words.slice(i, i + size).join(" "));
  return set;
}

const pages = files.map((name) => {
  const words = mainText(fs.readFileSync(path.join(DIR, name), "utf8"));
  return { ref: name.replace(".html", "").toUpperCase(), words: words.length, set: shingles(words) };
});

const results = pages.map((page) => {
  let best = { ref: null, score: 0 };
  for (const other of pages) {
    if (other === page) continue;
    let shared = 0;
    for (const item of page.set) if (other.set.has(item)) shared += 1;
    const score = shared / (page.set.size + other.set.size - shared);
    if (score > best.score) best = { ref: other.ref, score };
  }
  return { ref: page.ref, words: page.words, closest: best.ref, similarity: Math.round(best.score * 1000) / 10 };
});

if (process.argv.includes("--json")) {
  console.log(JSON.stringify(results, null, 2));
} else {
  const scores = results.map((r) => r.similarity).sort((a, b) => a - b);
  const median = scores[Math.floor(scores.length / 2)];
  console.log(`listings: ${results.length}  median closest-pair similarity: ${median}%  max: ${scores.at(-1)}%  over 50%: ${scores.filter((s) => s > 50).length}`);
  for (const r of [...results].sort((a, b) => b.similarity - a.similarity).slice(0, 10)) {
    console.log(`  ${r.ref} ~ ${r.closest}: ${r.similarity}%  (${r.words} words)`);
  }
}

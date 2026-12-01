/**
 * Append the listing-copywriter paragraphs to each record's opportunityNotes
 * in src/data/opportunities.ts — only when the paragraph passes every rule.
 *
 *   node scripts/listing-notes-apply.mjs            # check and apply
 *   node scripts/listing-notes-apply.mjs --dry-run  # check only
 *
 * Reads translation-work/listings/batch-N.json and out-N.json. A paragraph is
 * rejected if it names a year, a city, a builder or brand, an exact length,
 * implies availability on a potential opportunity, or falls outside 40-90
 * words. Rejected listings are printed and left unchanged.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIR = path.join(ROOT, "translation-work", "listings");
const STORE = path.join(ROOT, "src", "data", "opportunities.ts");
const dryRun = process.argv.includes("--dry-run");

const CITIES = [
  "Miami", "Palm Beach", "Fort Lauderdale", "San Diego", "Newport", "Naples", "Tampa", "Antigua",
  "Monaco", "St Maarten", "St Barths", "Annapolis", "Antibes", "Nice", "Cannes", "Palma",
  "Genoa", "Viareggio", "Bodrum", "Marmaris", "Nassau", "Exumas", "Key West", "Seattle",
];
const BRANDS = [
  "Feadship", "Lürssen", "Lurssen", "Benetti", "Heesen", "Oceanco", "Amels", "Sunseeker", "Azimut",
  "Ferretti", "Riva", "Sanlorenzo", "Princess", "Viking", "Horizon", "Westport", "Christensen",
  "Trinity", "Burger", "Hatteras", "Perini", "Baglietto", "CRN", "Codecasa", "Rossinavi", "Mangusta",
  "Custom Line", "Pershing", "Alia", "Bilgin", "Turquoise", "Numarine", "Prestige", "Hargrave",
];
const AVAILABILITY = /\b(for sale|available|on the market|listed|seller|asking|motivated|act fast|opportunity to acquire)\b/i;

const store = fs.readFileSync(STORE, "utf8");
const records = store.split(/\n  \{\n/).slice(1);
const byRef = new Map();
for (const record of records) {
  const ref = record.match(/publicReference: "([^"]+)"/)?.[1];
  if (ref) byRef.set(ref, record);
}

const problems = [];
const accepted = new Map();
const batches = fs.readdirSync(DIR).filter((name) => /^batch-\d+\.json$/.test(name)).sort();
for (const file of batches) {
  const batch = JSON.parse(fs.readFileSync(path.join(DIR, file), "utf8"));
  let out = {};
  try {
    out = JSON.parse(fs.readFileSync(path.join(DIR, file.replace("batch", "out")), "utf8"));
  } catch {
    problems.push(`${file}: no valid output`);
    continue;
  }
  for (const item of batch.items) {
    const text = typeof out[item.reference] === "string" ? out[item.reference].trim().replace(/\s+/g, " ") : "";
    const record = byRef.get(item.reference) ?? "";
    const issues = [];
    if (!text) issues.push("missing");
    const words = text.split(" ").filter(Boolean).length;
    if (words < 40 || words > 90) issues.push(`${words} words`);
    if (/\b(19|20)\d{2}\b/.test(text)) issues.push("names a year");
    for (const city of CITIES) if (new RegExp(`\\b${city}\\b`, "i").test(text)) issues.push(`city ${city}`);
    for (const brand of BRANDS) if (new RegExp(`\\b${brand}\\b`, "i").test(text)) issues.push(`brand ${brand}`);
    const ft = record.match(/lengthFt: (\d+)/)?.[1];
    if (ft && /confidentialityLevel: "confidential"/.test(record) && new RegExp(`\\b${ft}\\s?(ft|foot|feet)?\\b`).test(text)) {
      issues.push("exact length");
    }
    if (item.status === "POTENTIAL OPPORTUNITY" && AVAILABILITY.test(text) && !/\bif\b[^.]*\b(ever|came|comes)\b/i.test(text)) {
      issues.push("implies availability");
    }
    if (text.includes('"')) issues.push("double quote");
    if (issues.length) problems.push(`${item.reference}: ${issues.join(", ")}`);
    else accepted.set(item.reference, text);
  }
}

let updated = store;
for (const [ref, text] of accepted) {
  const start = updated.indexOf(`publicReference: "${ref}"`);
  const notesAt = updated.indexOf("opportunityNotes:", start);
  const open = updated.indexOf('"', notesAt);
  let close = open + 1;
  while (updated[close] !== '"' || updated[close - 1] === "\\") close += 1;
  const current = updated.slice(open + 1, close);
  if (current.includes(text)) continue;
  updated = updated.slice(0, close) + " " + text + updated.slice(close);
}

// A listing re-run in a later batch counts once: drop earlier failures for it.
const open = problems.filter((problem) => !accepted.has(problem.split(":")[0]));
problems.length = 0;
problems.push(...open);
console.log(`${accepted.size} paragraphs accepted, ${problems.length} rejected.`);
for (const problem of problems) console.log("  - " + problem);
if (!dryRun && updated !== store) {
  fs.writeFileSync(STORE, updated);
  console.log("src/data/opportunities.ts updated.");
}

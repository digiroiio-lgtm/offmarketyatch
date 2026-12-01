/**
 * Merge translator output into the generated catalog.
 *
 *   npm run i18n:apply -- --locale de
 *
 * Reads translation-work/<locale>/batch-NNN.json (the source) and the matching
 * out-NNN.json written by the translator agent ({ "<id>": "<translation>" }).
 * A batch is rejected whole if any id is missing, unknown or empty, so a
 * partial or malformed agent answer can never reach the catalog.
 *
 * Then, in order:
 * - translation-work/<locale>/review.json ({ "<English source>": "<corrected>" })
 *   is applied last, so the orchestrator's review corrections always win;
 * - entries whose English source no longer exists in the code are pruned
 *   from every locale, so the catalog never keeps stale or identifier strings.
 */
import fs from "node:fs/promises";
import path from "node:path";

import { LOCALES, ROOT, extractPhrases, readCatalog, writeCatalog } from "./i18n/core.mjs";

const index = process.argv.indexOf("--locale");
const locale = index === -1 ? undefined : process.argv[index + 1];
if (!LOCALES.includes(locale)) throw new Error("--locale must be one of: " + LOCALES.join(", "));

const dir = path.join(ROOT, "translation-work", locale);
const files = (await fs.readdir(dir)).filter((name) => /^batch-\d{3}\.json$/.test(name)).sort();
const catalog = await readCatalog();
catalog[locale] = catalog[locale] ?? {};

let applied = 0;
const problems = [];
for (const file of files) {
  const batch = JSON.parse(await fs.readFile(path.join(dir, file), "utf8"));
  const outFile = path.join(dir, file.replace("batch-", "out-"));
  let output;
  try {
    output = JSON.parse(await fs.readFile(outFile, "utf8"));
  } catch {
    problems.push(`${file}: no valid ${path.basename(outFile)}`);
    continue;
  }
  const ids = new Set(batch.items.map((item) => item.id));
  const missing = batch.items.filter((item) => typeof output[item.id] !== "string" || !output[item.id].trim());
  const unknown = Object.keys(output).filter((id) => !ids.has(id));
  if (missing.length || unknown.length) {
    problems.push(`${file}: ${missing.length} missing/empty, ${unknown.length} unknown ids`);
    continue;
  }
  for (const item of batch.items) catalog[locale][item.source] = output[item.id].trim();
  applied += batch.items.length;
}

let reviewed = 0;
try {
  const review = JSON.parse(await fs.readFile(path.join(dir, "review.json"), "utf8"));
  for (const [source, translation] of Object.entries(review)) {
    if (typeof translation === "string" && translation.trim()) {
      catalog[locale][source] = translation.trim();
      reviewed += 1;
    }
  }
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

const current = await extractPhrases();
let pruned = 0;
for (const entries of Object.values(catalog)) {
  for (const source of Object.keys(entries)) {
    if (!current.has(source)) {
      delete entries[source];
      pruned += 1;
    }
  }
}

await writeCatalog(catalog);
console.log(`${locale}: ${reviewed} review corrections applied, ${pruned} stale entries pruned.`);
console.log(`${locale}: applied ${applied} translations from ${files.length - problems.length}/${files.length} batches.`);
if (problems.length) {
  console.error("Rejected batches (re-run the translator for these):\n  " + problems.join("\n  "));
  process.exitCode = 1;
}

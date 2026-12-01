/**
 * Write the English source phrases that still need translating into small
 * JSON batches for the translator agents (see .claude/i18n/RUNBOOK.md).
 *
 *   npm run i18n:extract -- --locale de --scope pilot
 *   npm run i18n:extract -- --locale fr --scope all --batch-size 120
 *
 * Incremental: phrases already in the catalog for that locale are skipped
 * unless --force is passed. Output goes to translation-work/<locale>/, which
 * is not committed.
 */
import fs from "node:fs/promises";
import path from "node:path";

import { LOCALES, ROOT, extractPhrases, phraseId, readCatalog } from "./i18n/core.mjs";

/** First-wave pilot: shell, forms and the five core conversion pages. */
export const PILOT_SCOPE = [
  "src/components/",
  "src/lib/site.ts",
  "src/lib/leads.ts",
  "src/lib/intake/",
  "src/app/layout.tsx",
  "src/app/page.tsx",
  "src/app/off-market-yachts/",
  "src/app/request-private-access/",
  "src/app/sell-your-yacht-privately/",
  "src/app/contact/",
];

function arg(name, fallback) {
  const index = process.argv.indexOf("--" + name);
  if (index === -1) return fallback;
  const value = process.argv[index + 1];
  return value === undefined || value.startsWith("--") ? true : value;
}

const locale = arg("locale");
const scope = arg("scope", "all");
const batchSize = Number(arg("batch-size", 120));
const force = arg("force", false) === true;

if (!LOCALES.includes(locale)) throw new Error("--locale must be one of: " + LOCALES.join(", "));
if (!["pilot", "all"].includes(scope)) throw new Error("--scope must be pilot or all");

const phrases = await extractPhrases();
const existing = (await readCatalog())[locale] ?? {};

const pending = [];
for (const [source, files] of phrases) {
  const list = [...files].sort();
  if (scope === "pilot" && !list.some((file) => PILOT_SCOPE.some((prefix) => file.startsWith(prefix)))) continue;
  if (!force && typeof existing[source] === "string" && existing[source].trim()) continue;
  pending.push({ id: await phraseId(source), source, context: list[0] });
}
pending.sort((a, b) => a.context.localeCompare(b.context) || a.source.localeCompare(b.source));

const dir = path.join(ROOT, "translation-work", locale);
await fs.rm(dir, { recursive: true, force: true });
await fs.mkdir(dir, { recursive: true });

const batches = [];
for (let i = 0; i < pending.length; i += batchSize) batches.push(pending.slice(i, i + batchSize));
for (const [index, items] of batches.entries()) {
  const name = "batch-" + String(index + 1).padStart(3, "0");
  await fs.writeFile(path.join(dir, name + ".json"), JSON.stringify({ locale, batch: name, items }, null, 2));
}
await fs.writeFile(
  path.join(dir, "manifest.json"),
  JSON.stringify({ locale, scope, phrases: pending.length, batches: batches.length, created_at: new Date().toISOString() }, null, 2)
);
console.log(`${locale} (${scope}): ${pending.length} phrases to translate in ${batches.length} batches -> ${path.relative(ROOT, dir)}/`);

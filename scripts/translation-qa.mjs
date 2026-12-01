/**
 * Independent translation QA. Checks every translation present in the catalog;
 * `--complete` additionally requires full coverage of all three locales, and
 * is the gate before any locale is marked approved.
 *
 *   npm run i18n:qa            # partial catalogs allowed (pilot, work in progress)
 *   npm run i18n:qa -- --complete
 */
import fs from "node:fs/promises";
import path from "node:path";

import { LOCALES, ROOT, extractPhrases, readCatalog } from "./i18n/core.mjs";

const complete = process.argv.includes("--complete");
const catalog = await readCatalog();
const glossary = JSON.parse(await fs.readFile(path.join(ROOT, "src", "i18n", "glossary.json"), "utf8"));
const phrases = await extractPhrases();

const unexpected = Object.keys(catalog).filter((locale) => !LOCALES.includes(locale));
if (unexpected.length) throw new Error("Catalog contains unsupported locales: " + unexpected.join(", "));

/** Names and codes that must survive translation unchanged. */
const PROTECTED = /\b(OffMarketYacht|OMY-\d{4}|MOX YACHT|Lürssen|Feadship|Benetti|Heesen|Oceanco|Sunseeker|Azimut|Ferretti|Riva|Sanlorenzo|Viking|MYBA|LYBRA|USCG|MCA|IMO|SOLAS|MARPOL|NVDC|IALA)\b/g;

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
/**
 * Whether a translation uses a glossary term, allowing for inflection: every
 * word of the term must start a word in the translation once its last two
 * letters are dropped and umlauts/accents are folded ("qualifizierte Käufer"
 * matches "qualifizierten Käufern", "Privatverkauf" matches "Privatverkäufe").
 */
const fold = (text) => text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
function usesTerm(target, term) {
  const text = fold(target);
  if (text.includes(fold(term))) return true;
  const words = text.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  return fold(term)
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .every((word) => {
      const stem = word.length > 5 ? word.slice(0, -2) : word;
      return words.some((candidate) => candidate.startsWith(stem));
    });
}

const numbersIn = (text) => (text.match(/\d+(?:[.,]\d+)*/g) ?? []).map((n) => n.replace(/[.,]/g, ""));

let failed = false;
for (const locale of LOCALES) {
  const entries = Object.entries(catalog[locale] ?? {});
  const coverage = phrases.size ? Math.round((entries.filter(([source]) => phrases.has(source)).length / phrases.size) * 1000) / 10 : 0;
  const errors = [];

  for (const [source, target] of entries) {
    if (typeof target !== "string" || !target.trim()) errors.push(`empty: "${source}"`);
    if (/OMYQX\d{3}QXZ/.test(target)) errors.push(`placeholder left: "${source}"`);
    if (/&(?:amp|lt|gt|quot|apos|nbsp|[lr]squo|[lr]dquo|[mn]dash|hellip);|&#(?:x[0-9a-f]+|\d+);/i.test(target)) {
      errors.push(`HTML entity: "${source}"`);
    }
    for (const name of source.match(PROTECTED) ?? []) {
      if (!target.includes(name)) errors.push(`protected name "${name}" lost: "${source}"`);
    }
    const placeholders = (text) => (text.match(/\{\w+\}/g) ?? []).sort().join(" ");
    if (placeholders(source) !== placeholders(target)) errors.push(`placeholders changed: "${source}"`);
    const sourceNumbers = numbersIn(source);
    const targetNumbers = new Set(numbersIn(target));
    for (const n of sourceNumbers) {
      if (!targetNumbers.has(n)) errors.push(`number ${n} changed: "${source}"`);
    }
    for (const term of glossary[locale] ?? []) {
      if (new RegExp("\\b" + escapeRegExp(term.source) + "\\b", "i").test(source) &&
          !usesTerm(target, term.target)) {
        errors.push(`glossary "${term.source}" -> "${term.target}" not used: "${source}"`);
      }
    }
  }

  const unchanged = entries.filter(([source, target]) => source.length > 28 && source === target);
  if (unchanged.length > Math.max(12, Math.ceil(entries.length * 0.015))) {
    errors.push(`${unchanged.length} long phrases left untranslated`);
  }
  if (complete && coverage < 100) errors.push(`coverage ${coverage}% (complete catalog required)`);

  console.log(`${locale}: ${entries.length} translations, coverage ${coverage}% of ${phrases.size} source phrases, ${errors.length} problems`);
  if (errors.length) {
    failed = true;
    for (const error of errors.slice(0, 15)) console.log("  - " + error);
    if (errors.length > 15) console.log(`  … and ${errors.length - 15} more`);
  }
}

if (failed) {
  console.error("Translation QA failed.");
  process.exit(1);
}
console.log("Translation QA passed.");

import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const source = await fs.readFile(path.join(ROOT, "src", "i18n", "catalog.generated.ts"), "utf8");
const glossary = JSON.parse(await fs.readFile(path.join(ROOT, "src", "i18n", "glossary.json"), "utf8"));
const match = source.match(/= (\{[\s\S]*\});\s*$/);
if (!match) throw new Error("Could not parse generated translation catalog.");
const catalog = JSON.parse(match[1]);
const locales = ["it", "de", "fr"];
const catalogLocales = Object.keys(catalog).sort();
if (JSON.stringify(catalogLocales) !== JSON.stringify([...locales].sort())) {
  throw new Error("Catalog must contain only Italian, German and French. Found: " + catalogLocales.join(", "));
}

function escapeRegExp(value) {
  const special = ".^$*+?()[]{}|\\";
  return [...value].map((character) => special.includes(character) ? "\\" + character : character).join("");
}

let referenceCount = null;
for (const locale of locales) {
  const entries = Object.entries(catalog[locale] ?? {});
  if (!entries.length) throw new Error("No translations found for " + locale);
  if (referenceCount !== null && entries.length !== referenceCount) {
    throw new Error("Translation coverage mismatch for " + locale);
  }
  referenceCount = entries.length;

  const empty = entries.filter(([, value]) => typeof value !== "string" || !value.trim());
  if (empty.length) throw new Error(locale + " has " + empty.length + " empty translations.");

  const placeholders = entries.filter(([, value]) => /OMYQX\d{3}QXZ/.test(value));
  if (placeholders.length) throw new Error(locale + " has " + placeholders.length + " unresolved glossary placeholders.");

  const entities = entries.filter(([, value]) => /&(?:amp|lt|gt|quot|apos|nbsp|rsquo|lsquo|ldquo|rdquo|mdash|ndash|hellip);|&#(?:x[0-9a-f]+|\d+);/i.test(value));
  if (entities.length) throw new Error(locale + " has " + entities.length + " untranslated HTML entities.");

  const missingTerms = [];
  for (const [original, translated] of entries) {
    const glossaryMatches = [...(glossary[locale] ?? [])].sort((a, b) => b.source.length - a.source.length);
    const expected = [];
    let masked = original;
    for (const term of glossaryMatches) {
      const pattern = new RegExp("\\b" + escapeRegExp(term.source) + "\\b", "gi");
      masked = masked.replace(pattern, () => {
        expected.push(term.target);
        return "OMYQXPROTECTEDQXZ";
      });
    }
    for (const term of expected) {
      if (!translated.toLowerCase().includes(term.toLowerCase())) missingTerms.push({ source: original, expected: term });
    }
  }
  if (missingTerms.length) {
    const preview = missingTerms.slice(0, 8).map((item) => item.expected + " missing in \"" + item.source + "\"").join("\n");
    throw new Error(locale + " glossary consistency failed (" + missingTerms.length + " mismatches).\n" + preview);
  }

  const unchanged = entries.filter(([original, translated]) =>
    original.length > 28 && original === translated &&
    !/^(OffMarketYacht|MOX YACHT|Lürssen|Feadship|Benetti|Heesen|Oceanco|Sunseeker|Azimut|Ferretti|Riva|Sanlorenzo|Princess|Viking|Horizon|Red Ensign Group|IALA|USCG|MCA|IMO|SOLAS|MARPOL|MYBA|LYBRA)/i.test(original)
  );
  if (unchanged.length > Math.max(12, Math.ceil(entries.length * 0.015))) {
    throw new Error(locale + " has an unusually high number of untranslated long phrases: " + unchanged.length);
  }
  process.stdout.write(locale + ": " + entries.length + " phrases; glossary and coverage checks passed; " + unchanged.length + " unchanged long strings flagged for review.\n");
}
process.stdout.write("Translation QA passed for Italian, German and French.\n");

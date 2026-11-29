import fs from "node:fs/promises";
import path from "node:path";
import ts from "typescript";

const ROOT = process.cwd();
const SOURCE_ROOT = path.join(ROOT, "src");
const OUTPUT = path.join(SOURCE_ROOT, "i18n", "catalog.generated.ts");
const API_KEY = process.env.GOOGLE_TRANSLATE_API_KEY;
const TARGETS = ["it", "de", "fr"];
const REQUESTED_LOCALE = process.env.TRANSLATION_LOCALE;
const OUTPUT_FILE = process.env.TRANSLATION_OUTPUT_FILE;
if (REQUESTED_LOCALE && !TARGETS.includes(REQUESTED_LOCALE)) {
  throw new Error("TRANSLATION_LOCALE must be one of: " + TARGETS.join(", "));
}
if (REQUESTED_LOCALE && !OUTPUT_FILE) {
  throw new Error("TRANSLATION_OUTPUT_FILE is required when translating one locale at a time.");
}
const RUN_TARGETS = REQUESTED_LOCALE ? [REQUESTED_LOCALE] : TARGETS;
const GLOSSARY = JSON.parse(await fs.readFile(path.join(SOURCE_ROOT, "i18n", "glossary.json"), "utf8"));
const TRANSLATABLE_KEYS = new Set([
  "title", "metaTitle", "metaDescription", "description", "standfirst", "intro",
  "heading", "body", "content", "paragraphs", "bullets", "keyTakeaway", "eyebrow",
  "ctaLabel", "secondaryCtaLabel", "linkLabel", "label", "term", "detail",
  "emptyMessage", "inventoryHeading", "cluster", "question", "answer",
  "placeholder", "footnote", "text", "headingLabel", "note", "subtitle", "options", "h1", "primaryLabel", "secondaryLabel", "hint", "legend",
  "summary", "tagline", "headline", "caption", "buttonText", "alt", "aria-label", "aria-description", "message", "error", "fields",
  "columns", "rows", "items", "steps", "features", "benefits", "services", "highlights", "examples",
  "useCases", "topics", "questions", "answers", "sections", "faqs", "relatedLinks", "labels",
  "callouts", "disclaimers", "quotes", "subheading", "subTitle", "cta", "primaryAction", "secondaryAction",
]);

if (!API_KEY) {
  throw new Error("Set GOOGLE_TRANSLATE_API_KEY before running npm run i18n:translate.");
}

async function walk(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (["admin", "i18n"].includes(entry.name)) continue;
      files.push(...(await walk(full)));
    } else if (/\.(tsx?|mts|cts)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

function isInsideTranslateCall(node, source) {
  let current = node.parent;
  while (current && current !== source) {
    if (
      ts.isCallExpression(current) &&
      ts.isIdentifier(current.expression) &&
      current.expression.text === "t"
    ) return true;
    current = current.parent;
  }
  return false;
}

function decodeEntities(value) {
  const named = {
    amp: "&", apos: "'", quot: '"', lt: "<", gt: ">", nbsp: " ",
    rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”",
    mdash: "—", ndash: "–", hellip: "…", copy: "©", reg: "®",
    trade: "™", euro: "€", pound: "£",
  };
  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, code) => {
    if (code[0] === "#") {
      const point = code[1].toLowerCase() === "x"
        ? Number.parseInt(code.slice(2), 16)
        : Number.parseInt(code.slice(1), 10);
      return Number.isFinite(point) ? String.fromCodePoint(point) : entity;
    }
    return named[code.toLowerCase()] ?? entity;
  });
}

function escapeRegExp(value) {
  const special = ".^$*+?()[]{}|\\";
  return [...value].map((character) => special.includes(character) ? "\\" + character : character).join("");
}

function applyCase(source, target) {
  if (source === source.toUpperCase()) return target.toUpperCase();
  if (/^[A-Z]/.test(source)) return target.charAt(0).toUpperCase() + target.slice(1);
  return target;
}

function protectGlossaryTerms(phrase, locale) {
  const entries = [...(GLOSSARY[locale] ?? [])].sort((a, b) => b.source.length - a.source.length);
  const replacements = [];
  let protectedText = phrase;
  for (const entry of entries) {
    const pattern = new RegExp("\\b" + escapeRegExp(entry.source) + "\\b", "gi");
    protectedText = protectedText.replace(pattern, (matched) => {
      const token = "OMYQX" + String(replacements.length).padStart(3, "0") + "QXZ";
      replacements.push({ token, value: applyCase(matched, entry.target) });
      return token;
    });
  }
  return { text: protectedText, replacements };
}

function restoreGlossaryTerms(translated, replacements) {
  let result = translated;
  for (const item of replacements) {
    if (!result.includes(item.token)) {
      throw new Error("Translation provider altered a protected glossary token: " + item.token);
    }
    result = result.replaceAll(item.token, item.value);
  }
  return decodeEntities(result);
}

function isInsideOptionsArray(node, source, fileName) {
  const isPublicFormFile = fileName.includes(path.sep + "components" + path.sep + "forms" + path.sep);
  if (!isPublicFormFile) return false;
  let current = node.parent;
  while (current && current !== source) {
    if (
      ts.isVariableDeclaration(current) &&
      ts.isIdentifier(current.name) &&
      /^[A-Z][A-Z0-9_]*$/.test(current.name.text)
    ) return true;
    current = current.parent;
  }
  return false;
}

function isLeadValidationMessage(node, source) {
  let current = node.parent;
  while (current && current !== source) {
    if (
      ts.isNewExpression(current) &&
      ts.isIdentifier(current.expression) &&
      current.expression.text === "LeadValidationError" &&
      current.arguments?.[0] === node
    ) return true;
    current = current.parent;
  }
  return false;
}

function collectStrings(fileName, sourceText, output) {
  const source = ts.createSourceFile(fileName, sourceText, ts.ScriptTarget.Latest, true);
  function visit(node, activeKey = "") {
    let key = activeKey;
    if (ts.isPropertyAssignment(node)) {
      key = ts.isIdentifier(node.name) || ts.isStringLiteral(node.name) ? node.name.text : activeKey;
    } else if (ts.isJsxAttribute(node) && node.name && ts.isIdentifier(node.name)) {
      key = node.name.text;
    }

    if (ts.isJsxText(node)) {
      const text = decodeEntities(node.getText(source)).replace(/\s+/g, " ").trim();
      if (text.length > 1) output.add(text);
    } else if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      const text = node.text.replace(/\s+/g, " ").trim();
      const inFormOptions = isInsideOptionsArray(node, source, fileName) && !/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(text);
      const translatable = TRANSLATABLE_KEYS.has(key) || isInsideTranslateCall(node, source) || inFormOptions || isLeadValidationMessage(node, source);
      if (
        translatable &&
        text.length > 1 &&
        !text.startsWith("/") &&
        !/^https?:\/\//i.test(text) &&
        !/^[A-Z0-9_:-]{3,}$/.test(text)
      ) output.add(text);
    }
    ts.forEachChild(node, (child) => visit(child, key));
  }
  visit(source);
}

const sourceFiles = (await walk(SOURCE_ROOT)).filter((file) =>
  !file.includes(path.sep + "admin" + path.sep) &&
  !file.endsWith(path.sep + "opportunities.ts") &&
  !file.endsWith(path.sep + "research-candidates.ts") &&
  !file.endsWith(path.sep + "sources.ts") &&
  !file.endsWith(path.sep + "catalog.generated.ts")
);

const phrases = new Set();
for (const file of sourceFiles) {
  collectStrings(file, await fs.readFile(file, "utf8"), phrases);
}
const ordered = [...phrases].sort((a, b) => a.localeCompare(b));
const catalog = Object.fromEntries(RUN_TARGETS.map((locale) => [locale, {}]));

function batches(items, maxItems = 80, maxChars = 28000) {
  const result = [];
  let batch = [];
  let size = 0;
  for (const item of items) {
    if (batch.length >= maxItems || size + item.length > maxChars) {
      if (batch.length) result.push(batch);
      batch = [];
      size = 0;
    }
    batch.push(item);
    size += item.length;
  }
  if (batch.length) result.push(batch);
  return result;
}

for (const locale of RUN_TARGETS) {
  const groups = batches(ordered);
  let completed = 0;
  for (const group of groups) {
    const protectedGroup = group.map((phrase) => protectGlossaryTerms(phrase, locale));
    const response = await fetch("https://translation.googleapis.com/language/translate/v2?key=" + encodeURIComponent(API_KEY), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q: protectedGroup.map((item) => item.text), source: "en", target: locale, format: "text" }),
    });
    if (!response.ok) {
      const detail = await response.text();
      throw new Error("Google Translate request failed for " + locale + ": " + response.status + " " + detail.slice(0, 500));
    }
    const payload = await response.json();
    const translations = payload?.data?.translations ?? [];
    if (translations.length !== group.length) {
      throw new Error("Translation count mismatch for " + locale + ": expected " + group.length + ", received " + translations.length);
    }
    group.forEach((phrase, index) => {
      catalog[locale][phrase] = restoreGlossaryTerms(
        translations[index].translatedText,
        protectedGroup[index].replacements
      );
    });
    completed += group.length;
    process.stdout.write(locale + ": " + completed + "/" + ordered.length + "\n");
  }
}

if (OUTPUT_FILE) {
  await fs.mkdir(path.dirname(path.resolve(OUTPUT_FILE)), { recursive: true });
  const locale = RUN_TARGETS[0];
  await fs.writeFile(OUTPUT_FILE, JSON.stringify(catalog[locale], null, 2), "utf8");
  process.stdout.write("Wrote " + Object.keys(catalog[locale]).length + " phrases for " + locale + " to " + OUTPUT_FILE + "\n");
} else {
  const output = "import type { SupportedLocale } from \"@/lib/i18n\";\n\n" +
    "/** Generated by npm run i18n:translate. Do not edit by hand. */\n" +
    "export const GENERATED_TRANSLATIONS: Partial<Record<SupportedLocale, Record<string, string>>> = " +
    JSON.stringify(catalog, null, 2) + ";\n";
  await fs.writeFile(OUTPUT, output, "utf8");
  process.stdout.write("Wrote " + ordered.length + " source phrases across " + RUN_TARGETS.length + " locales to " + path.relative(ROOT, OUTPUT) + "\n");
}

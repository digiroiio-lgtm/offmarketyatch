import fs from "node:fs/promises";
import path from "node:path";
import ts from "typescript";

/**
 * Shared source-copy extraction for the localisation pipeline.
 *
 * Walks public source files and collects every user-facing English string the
 * runtime translator (`t()` and `translateTree`) will look up. Confidential
 * inventory, research candidates, source references, admin screens and the
 * generated catalog are excluded, so nothing withheld can reach a translator.
 */

export const ROOT = process.cwd();
export const SOURCE_ROOT = path.join(ROOT, "src");
export const CATALOG_FILE = path.join(SOURCE_ROOT, "i18n", "catalog.generated.ts");
export const LOCALES = ["it", "de", "fr"];

export const TRANSLATABLE_KEYS = new Set([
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
      (current.expression.text === "t" || current.expression.text === "tpl")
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


function add(output, text, fileName) {
  const files = output.get(text) ?? new Set();
  files.add(path.relative(ROOT, fileName));
  output.set(text, files);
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

/** True when the literal is itself the first argument of t(locale, …) or tpl(…). */
function isDirectTranslateArgument(node) {
  const call = node.parent;
  if (!call || !ts.isCallExpression(call) || !ts.isIdentifier(call.expression)) return false;
  if (call.expression.text === "t") return call.arguments?.[1] === node;
  if (call.expression.text === "tpl") return call.arguments?.[0] === node;
  return false;
}

function isLeadValidationMessage(node, source) {
  let current = node.parent;
  while (current && current !== source) {
    if (
      ts.isNewExpression(current) &&
      ts.isIdentifier(current.expression) &&
      current.expression.text === "LeadValidationError" &&
      // (field, message): the field name is an identifier, only the message is copy.
      current.arguments?.[1] === node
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
      if (text.length > 1) add(output, text, fileName);
    } else if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      const text = node.text.replace(/\s+/g, " ").trim();
      const inFormOptions = isInsideOptionsArray(node, source, fileName) && !/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(text);
      const translatable = TRANSLATABLE_KEYS.has(key) || isInsideTranslateCall(node, source) || inFormOptions || isLeadValidationMessage(node, source);
      if (
        translatable &&
        text.length > 1 &&
        !text.startsWith("/") &&
        !/^https?:\/\//i.test(text) &&
        !/^[A-Z0-9_:-]{3,}$/.test(text) &&
        // A lone lowercase token in code ("yes", "unknown", "silhouette") is a
        // value or identifier, not copy — unless it is passed straight to t().
        !(/^[a-z][a-z0-9_-]*$/.test(text) && !isDirectTranslateArgument(node))
      ) add(output, text, fileName);
    }
    ts.forEachChild(node, (child) => visit(child, key));
  }
  visit(source);
}


const EXCLUDED = ["opportunities.ts", "research-candidates.ts", "sources.ts", "catalog.generated.ts"];

/** Map of English phrase -> set of repo-relative files it appears in. */
export async function extractPhrases() {
  const files = (await walk(SOURCE_ROOT)).filter(
    (file) =>
      !file.includes(path.sep + "admin" + path.sep) &&
      !EXCLUDED.some((name) => file.endsWith(path.sep + name))
  );
  const phrases = new Map();
  for (const file of files) collectStrings(file, await fs.readFile(file, "utf8"), phrases);
  return phrases;
}

/** Stable id for a phrase: changes only when the English source changes. */
export async function phraseId(text) {
  const { createHash } = await import("node:crypto");
  return createHash("sha1").update(text).digest("hex").slice(0, 12);
}

export async function readCatalog() {
  try {
    const source = await fs.readFile(CATALOG_FILE, "utf8");
    const match = source.match(/= (\{[\s\S]*\});\s*$/);
    return match ? JSON.parse(match[1]) : {};
  } catch {
    return {};
  }
}

export async function writeCatalog(catalog) {
  const ordered = Object.fromEntries(
    LOCALES.filter((locale) => catalog[locale] && Object.keys(catalog[locale]).length).map((locale) => [
      locale,
      Object.fromEntries(Object.entries(catalog[locale]).sort(([a], [b]) => a.localeCompare(b))),
    ])
  );
  const output =
    'import type { SupportedLocale } from "@/lib/i18n";\n\n' +
    "/** Generated by npm run i18n:apply from reviewed translation batches. Do not edit by hand. */\n" +
    "export const GENERATED_TRANSLATIONS: Partial<Record<SupportedLocale, Record<string, string>>> = " +
    JSON.stringify(ordered, null, 2) +
    ";\n";
  await fs.writeFile(CATALOG_FILE, output, "utf8");
}

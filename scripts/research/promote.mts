/**
 * Turn reviewed research candidates into published opportunity records.
 *
 *   node --conditions=react-server --import ./scripts/lib/ts-alias.mjs \
 *     --experimental-strip-types --no-warnings scripts/research/promote.mts RC-010 RC-011 ...
 *
 * Each candidate goes through `promoteToDraftRecord()`, which refuses while any
 * publication blocker remains and copies only the reviewer's allow-listed
 * projection. The draft is then marked published (the owner approves by
 * merging the pull request) and appended to `OPPORTUNITY_RECORDS`. Records
 * whose slug already exists are skipped, so the script is safe to re-run.
 */
import fs from "node:fs";
import path from "node:path";

const { RESEARCH_CANDIDATES } = await import("@/data/research-candidates");
const { OPPORTUNITY_RECORDS } = await import("@/data/opportunities");
const { promoteToDraftRecord } = await import("@/lib/research");

const ids = process.argv.slice(2);
if (!ids.length) throw new Error("Pass the candidate ids to promote.");

const PUBLISHED_AT = process.env.PUBLISHED_AT ?? new Date().toISOString();
const FILE = path.join(process.cwd(), "src", "data", "opportunities.ts");
const existing = new Set(OPPORTUNITY_RECORDS.map((r: { slug: string }) => r.slug));

const literal = (value: unknown, indent: string): string => {
  if (value === null || typeof value !== "object") {
    if (typeof value === "number" && Number.isInteger(value) && Math.abs(value) >= 10_000) {
      return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, "_");
    }
    return JSON.stringify(value);
  }
  const inner = indent + "  ";
  if (Array.isArray(value)) {
    if (!value.length) return "[]";
    return "[\n" + value.map((v) => inner + literal(v, inner)).join(",\n") + ",\n" + indent + "]";
  }
  const entries = Object.entries(value as Record<string, unknown>);
  return "{\n" + entries.map(([k, v]) => `${inner}${k}: ${literal(v, inner)}`).join(",\n") + ",\n" + indent + "}";
};

const blocks: string[] = [];
for (const id of ids) {
  const candidate = RESEARCH_CANDIDATES.find((c: { id: string }) => c.id === id);
  if (!candidate) throw new Error(`Unknown candidate ${id}`);
  const record = promoteToDraftRecord(candidate);
  if (existing.has(record.slug)) {
    console.log(`skip ${id}: ${record.slug} already in OPPORTUNITY_RECORDS`);
    continue;
  }
  record.status = "published";
  record.createdAt = PUBLISHED_AT;
  record.updatedAt = PUBLISHED_AT;
  record.publishedAt = PUBLISHED_AT;
  blocks.push("  " + literal(record, "  ") + ",\n");
  console.log(`promote ${id} -> ${record.publicReference}`);
}

if (blocks.length) {
  const source = fs.readFileSync(FILE, "utf8");
  const end = source.lastIndexOf("];");
  fs.writeFileSync(FILE, source.slice(0, end) + blocks.join("") + source.slice(end));
}
console.log(`${blocks.length} record(s) appended.`);

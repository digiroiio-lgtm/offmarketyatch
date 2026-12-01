/**
 * Briefs for the listing-copywriter agents: one entry per published listing,
 * built from an explicit allow-list of PUBLISHED fields only. Length and year
 * are masked exactly as the public page masks them; no *Private field, seller
 * signal or exact figure is ever copied.
 *
 *   node --conditions=react-server --experimental-strip-types scripts/listing-briefs.mts
 *
 * Writes translation-work/listings/batch-N.json (not committed).
 */
import fs from "node:fs";
import path from "node:path";

import { OPPORTUNITY_RECORDS } from "../src/data/opportunities.ts";
import { compactUsd, maskedLengthRange, maskedYearRange } from "../src/lib/format.ts";

const BATCHES = 3;
const published = OPPORTUNITY_RECORDS.filter((record) => record.status === "published");

const briefs = published.map((r) => {
  const length =
    r.confidentialityLevel === "confidential" ? maskedLengthRange(r.lengthFt).label : `${r.lengthFt} ft`;
  const year = r.year === null ? "year on request" : r.yearAsRange ? maskedYearRange(r.year) : String(r.year);
  const price =
    r.priceVisibility === "on-request" || (r.priceMin === null && r.priceMax === null)
      ? "price on request"
      : `${compactUsd(r.priceMin ?? r.priceMax!)}–${compactUsd(r.priceMax ?? r.priceMin!)}`;
  return {
    reference: r.publicReference,
    status: r.availabilityType,
    type: r.type,
    length,
    year,
    refit: r.yearAsRange ? null : r.refitYear,
    buildRegion: r.buildRegion,
    hull: r.hullMaterial,
    guests: r.guests,
    cabins: r.cabins,
    crew: r.crew,
    cruisingArea: r.locationPublic,
    price,
    condition: r.condition,
    usage: r.usageProfile,
    existingDescription: r.descriptionPublic,
    existingNotes: r.opportunityNotes,
  };
});

const dir = path.join(process.cwd(), "translation-work", "listings");
fs.rmSync(dir, { recursive: true, force: true });
fs.mkdirSync(dir, { recursive: true });
const size = Math.ceil(briefs.length / BATCHES);
for (let i = 0; i < BATCHES; i += 1) {
  const items = briefs.slice(i * size, (i + 1) * size);
  fs.writeFileSync(path.join(dir, `batch-${i + 1}.json`), JSON.stringify({ batch: i + 1, items }, null, 2));
}
console.log(`${briefs.length} listing briefs in ${BATCHES} batches -> translation-work/listings/`);

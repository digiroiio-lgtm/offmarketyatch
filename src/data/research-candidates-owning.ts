import "server-only";

import type {
  ProposedPublic,
  ResearchCandidate,
  ResearchCurrency,
} from "@/data/research-candidates";

/**
 * Research batch sourced from the Owning marketplace feed (read-only), each
 * hull confirmed on the original broker page. Only hulls whose broker page was
 * opened and read, showed an asking price, a location and a build country, and
 * are not unique enough to be recognised from a masked profile, are kept.
 *
 * Private by construction: names, builders, brokers, exact prices and URLs stay
 * here; only `proposedPublic` can reach the public record.
 */
const CHECKED = "2026-12-05";
const REVIEWED = "2026-12-06";

const LAWFUL_BASIS =
  "Masked derivative of a publicly advertised broker listing; no name, builder, broker, exact location, images or exact price published; no contact with the seller; availability not confirmed.";

interface OwningInput {
  id: string;
  lengthFt: number;
  year: number;
  builderKey: string;
  name: string;
  model: string;
  price: number;
  currency: ResearchCurrency;
  source: { url: string; label: string };
  sameHullListingCount: number;
  gaps?: string[];
  previousPrice?: number;
  proposedPublic: ProposedPublic;
}

function owningCandidate(input: OwningInput): ResearchCandidate {
  return {
    id: input.id,
    status: "INTERNAL_RESEARCH",
    nominalLengthFt: input.lengthFt,
    year: input.year,
    builderKey: input.builderKey,
    namePrivate: input.name,
    modelPrivate: input.model,
    modelOnly: false,
    suppliedPrice: { amount: input.price, currency: input.currency },
    observedPrices: [
      {
        amount: input.price,
        currency: input.currency,
        kind: "advertised-unverified",
        sourceUrl: input.source.url,
        checkedOn: CHECKED,
        note: "Asking price shown on the broker page when it was opened.",
      },
      ...(input.previousPrice
        ? [
            {
              amount: input.previousPrice,
              currency: input.currency,
              kind: "historical" as const,
              sourceUrl: input.source.url,
              checkedOn: CHECKED,
              note: "Earlier asking price shown struck through on the same page.",
            },
          ]
        : []),
    ],
    sources: [
      {
        url: input.source.url,
        label: input.source.label,
        checkedOn: CHECKED,
        opened: true,
      },
    ],
    verification: {
      identity: "confirmed",
      duplicateOf: null,
      sameHullListingCount: input.sameHullListingCount,
      advertisedPublicly: true,
      availabilityEvidence: "public-advertisement-unverified",
      sellerPosition: "unconfirmed",
      classMatch: "luxury-yacht",
      gaps: [
        "Availability not confirmed with the listing broker",
        "Seller position unknown",
        ...(input.gaps ?? []),
      ],
    },
    publication: {
      approved: true,
      reviewer: "owner",
      reviewedOn: REVIEWED,
      lawfulBasisNote: LAWFUL_BASIS,
      proposedPublic: input.proposedPublic,
    },
  };
}

export const OWNING_RESEARCH_CANDIDATES: ResearchCandidate[] = [
  owningCandidate({
    id: "RC-010",
    lengthFt: 144,
    year: 2009,
    builderKey: "mmgi",
    name: "BLADE II",
    model: "MMGI 44M",
    price: 9_500_000,
    previousPrice: 9_950_000,
    currency: "EUR",
    source: {
      url: "https://www.northropandjohnson.com/yachts-for-sale/blade-ii-144-mmgi-shipyard",
      label: "Northrop & Johnson",
    },
    sameHullListingCount: 0,
    proposedPublic: {
      publicReference: "OMY-1313",
      slug: "omy-1313",
      type: "Sport Yacht",
      buildRegion: "Italian Build",
      locationPublic: "Mediterranean",
      country: "France",
      priceBand: null,
      descriptionPublic:
        "A fast Italian-built aluminium sport yacht from the late 2000s, with five en-suite cabins for ten guests and several refit periods since launch. A profile of the semi-displacement yacht chosen for quick hops along the Riviera rather than long ocean passages.",
      opportunityNotes:
        "Aluminium keeps weight down, which is where the speed comes from, but it rewards a survey that looks closely at galvanic protection and paint condition. Several refits over the years mean the paperwork matters: ask which systems were renewed and when. A semi-displacement hull trades range for pace, so plan cruising around short legs. Ten guests in five cabins makes this a generous layout for the length.",
    },
  }),
  owningCandidate({
    id: "RC-011",
    lengthFt: 125,
    year: 2021,
    builderKey: "azimut",
    name: "SHABBY",
    model: "Azimut Grande Trideck",
    price: 13_900_000,
    currency: "EUR",
    source: {
      url: "https://www.denisonyachtsales.com/yachts-for-sale/shabby-125-azimut",
      label: "Denison Yacht Sales",
    },
    sameHullListingCount: 1,
    proposedPublic: {
      publicReference: "OMY-1314",
      slug: "omy-1314",
      type: "Motor Yacht",
      buildRegion: "Italian Build",
      locationPublic: "Mediterranean",
      country: "Turkey",
      priceBand: null,
      descriptionPublic:
        "A recent Italian-built tri-deck motor yacht from the early 2020s with six guest cabins. A profile of the modern series-production tri-deck now often seen cruising the Turkish coast and the Greek islands.",
      opportunityNotes:
        "A near-new series yacht is usually judged against the price and delivery slot of a new hull from the same yard, so the comparison is easy to make. Check what remains of the builder's warranty and whether it transfers. Six cabins on three decks gives charter-friendly volume; ask whether the yacht has been chartered and how many hours the engines carry. Tri-deck interiors at this size vary a lot between owners' specifications.",
    },
  }),
  owningCandidate({
    id: "RC-012",
    lengthFt: 141,
    year: 2019,
    builderKey: "yildiz",
    name: "SUNRISE",
    model: "Yildiz 43m",
    price: 15_900_000,
    currency: "EUR",
    source: {
      url: "https://yachtbuyer.com/en/yildiz-shipyard/for-sale/sunrise-398e8b6e",
      label: "YachtBuyer",
    },
    sameHullListingCount: 0,
    proposedPublic: {
      publicReference: "OMY-1315",
      slug: "omy-1315",
      type: "Superyacht",
      buildRegion: "Turkish Build",
      locationPublic: "Mediterranean",
      country: "Italy",
      priceBand: null,
      descriptionPublic:
        "A Turkish-built superyacht from the late 2010s, with five cabins for twelve guests. A profile of the custom displacement yacht that Turkish yards have delivered in growing numbers to European owners over the last decade.",
      opportunityNotes:
        "Turkish custom yachts often offer more volume per euro than northern European builds of the same length, so resale comparisons should be made like for like. Ask for the class status and the flag history, and look at how the build specification was documented. Twelve guests in five cabins points to a layout planned for charter. A displacement hull of this size brings range and comfort at modest speeds.",
    },
  }),
  owningCandidate({
    id: "RC-013",
    lengthFt: 131,
    year: 2009,
    builderKey: "wally",
    name: "BLACK SAILS",
    model: "Wally 130",
    price: 10_900_000,
    currency: "EUR",
    source: {
      url: "https://marcusyachting.com/sailing-yachts/wally-130-black-sails-for-sale",
      label: "Marcus Yachting",
    },
    sameHullListingCount: 0,
    proposedPublic: {
      publicReference: "OMY-1316",
      slug: "omy-1316",
      type: "Sailing Yacht",
      buildRegion: "Italian Build",
      locationPublic: "Mediterranean",
      country: "France",
      priceBand: null,
      descriptionPublic:
        "An Italian-built performance sailing yacht from the late 2000s, with four cabins and room for eleven guests. A profile of the fast, minimalist cruiser-racer that suits owners who want to sail hard on regatta days and cruise in comfort between them.",
      opportunityNotes:
        "On a performance sailing yacht the rig and sails are a large share of the value, so ask for the rigging inspection dates and the age of the sail wardrobe. Composite hulls of this period deserve a non-destructive survey. A racing history adds appeal but also wear; ask how the yacht was used in recent seasons. Crew size and berth arrangement matter for anyone planning to race as well as cruise.",
    },
  }),
  owningCandidate({
    id: "RC-014",
    lengthFt: 112,
    year: 2024,
    builderKey: "benetti",
    name: "A+",
    model: "Benetti Oasis 34M",
    price: 18_750_000,
    currency: "EUR",
    source: {
      url: "https://www.yachtbuyer.com/en-gb/benetti/for-sale/a-and-96edad24",
      label: "YachtBuyer",
    },
    sameHullListingCount: 0,
    gaps: [
      "Listing page labels the hull as off-market; broker not identified on the page",
    ],
    proposedPublic: {
      publicReference: "OMY-1317",
      slug: "omy-1317",
      type: "Motor Yacht",
      buildRegion: "Italian Build",
      locationPublic: "Mediterranean",
      country: "Croatia",
      priceBand: null,
      descriptionPublic:
        "A nearly new Italian-built motor yacht from the mid 2020s, with five cabins for ten guests and an open beach-club stern. A profile of the compact, terrace-led layout designed for long days at anchor in the Adriatic.",
      opportunityNotes:
        "A yacht only a season or two old is mostly weighed against a new build's waiting list, so the time saved is part of the case. Confirm the warranty position and any snagging still open with the yard. Open aft terraces are popular but add maintenance to exterior finishes. Ask how the yacht has been used since delivery and whether it is in private or commercial registration.",
    },
  }),
  owningCandidate({
    id: "RC-015",
    lengthFt: 124,
    year: 2008,
    builderKey: "palmer-johnson",
    name: "IZUMI",
    model: "Palmer Johnson 124 Sports Cruiser",
    price: 6_499_000,
    currency: "USD",
    source: {
      url: "https://alliedmarine.com/used-yachts-for-sale/2008-palmer-johnson-124-ft-yacht-for-sale",
      label: "Allied Marine",
    },
    sameHullListingCount: 1,
    proposedPublic: {
      publicReference: "OMY-1318",
      slug: "omy-1318",
      type: "Sport Yacht",
      buildRegion: "North American Build",
      locationPublic: "Florida",
      country: "United States",
      priceBand: { min: 5_000_000, max: 8_000_000 },
      descriptionPublic:
        "An American-built aluminium sports cruiser from the late 2000s, with seven cabins and a top speed near thirty knots. A profile of the long, narrow fast yacht favoured for runs between South Florida, the Bahamas and the Gulf coast.",
      opportunityNotes:
        "High-output diesel engines on a fast aluminium hull make engine hours and overhaul records the first thing to check. Ask for the stabiliser service history and an ultrasonic thickness survey of the hull. Seven cabins is unusual for the length and gives flexibility for family and crew. U.S. waters restrictions on sale to residents may apply to foreign-flagged yachts, so confirm the flag and duty status early.",
    },
  }),
];

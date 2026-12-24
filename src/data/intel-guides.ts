/**
 * Buyer Intelligence Hub guides.
 *
 * Each guide has an evidence pack in research/intel/<slug>.json and must pass
 * `npm run intel:qa` before its `status: "draft"` is removed. Facts come from
 * the pack; the analysis, comparisons and buyer conclusions are our own.
 */
import type { Article } from "@/data/articles";

const PUBLISHED = "2026-12-05";

const SHIPYARD_CTA = {
  title: "Find the right yacht from this yard, privately.",
  body: "Tell us the builder, size and budget you have in mind and how you intend to use the yacht. We search the private market and come back with what is genuinely there, under the owner's terms.",
};

export const INTEL_GUIDES: Article[] = [
  {
    slug: "buying-a-pre-owned-lurssen",
    title: "Buying a Pre-Owned Lürssen: A Buyer's Guide",
    metaTitle: "Pre-Owned Lürssen Yacht: Buyer's Guide",
    metaDescription:
      "How to buy a pre-owned Lürssen: what sets the yard apart, how these yachts change hands, the records to check and how refit history affects value.",
    standfirst:
      "Lürssen builds some of the largest private yachts afloat, and most of them change hands quietly. What a buyer needs to know before the first conversation.",
    cluster: "Buying",
    hub: "shipyard",
    primaryKeyword: "pre-owned lürssen buyer guide",
    readingMinutes: 8,
    published: PUBLISHED,
    updated: PUBLISHED,
    keyTakeaway:
      "A pre-owned Lürssen is almost always a large custom yacht, so the buying question is less about the yard than about the individual hull: its class status, refit history and documentation. Most change hands privately, so access comes through a broker who knows which owners would consider an offer, not through public listings.",
    intro: [
      "Lürssen is a family-owned German shipbuilder based in Bremen-Vegesack, founded in 1875 and run today by the fourth generation of the family. Alongside its naval work it has become one of the best-known builders of large custom yachts, including Azzam, which at 180 m was the longest private yacht in the world when she was delivered.",
      "That reputation shapes the pre-owned market. These are rarely yachts that sit on a public listing waiting for any buyer. They are one-off builds, often owned by people who value discretion, and a meaningful share of them change hands between principals and their advisers before a listing is ever written. This guide covers what a buyer should understand before that first conversation.",
    ],
    answers: [
      {
        question: "Why buy a pre-owned Lürssen rather than build new?",
        answer:
          "Time and certainty. A large custom new build takes years from contract to delivery, while a pre-owned yacht can be surveyed, contracted and used within a season. The buyer also sees exactly what they are getting: the yacht exists, her records exist, and her performance can be tested on a sea trial.",
      },
      {
        question: "Are pre-owned Lürssen yachts publicly listed?",
        answer:
          "Some are, but many are not. At this size an owner often prefers a confidential sale: the buyer pool is small, a public listing invites speculation, and the right buyer is usually reached through a handful of brokers. A buyer who only watches public listings sees part of the market.",
      },
      {
        question: "What matters most when assessing one?",
        answer:
          "The individual yacht, not the badge. Class status and survey cycle, machinery hours, the scope and quality of past refits, and who carried them out matter more than the builder's name. On a custom build, complete documentation is a large part of the value.",
      },
    ],
    sections: [
      {
        heading: "What sets Lürssen apart as a builder",
        paragraphs: [
          "Lürssen combines a long naval shipbuilding tradition with a custom yacht business the family built up from the late 1980s. That engineering background shows in the type of projects it takes on: large, technically complex steel and aluminium yachts built in covered halls at several yards in northern Germany.",
          "For a buyer, the practical consequence is that a Lürssen is usually at the top of the size range and close to fully custom. There is no catalogue of standard models to compare like for like. Two Lürssen yachts of similar length can differ completely in layout, systems and condition, which is why each one has to be assessed on its own records.",
        ],
      },
      {
        heading: "How pre-owned Lürssen yachts change hands",
        paragraphs: [
          "At the upper end of the market, a sale is often prepared quietly. The owner's broker approaches a short list of buyers' representatives, a non-disclosure agreement is signed before the name and specification are shared, and a viewing is arranged around the yacht's programme rather than a show calendar.",
          "This has two consequences for a buyer. First, the best opportunities may never appear publicly, so being known to the brokers who handle them matters. Second, the process rewards preparation: a buyer who has a clear brief, a representative and evidence of funds is the one an owner's broker calls first.",
        ],
        bullets: [
          "Agree a written brief: size range, intended use, cruising area, timing and budget including running costs.",
          "Appoint a buyer's representative who can approach owners' brokers confidentially.",
          "Expect to sign a non-disclosure agreement before the yacht is named.",
          "Plan for survey, sea trial and a review of class and flag documents before any deposit becomes non-refundable.",
        ],
      },
      {
        heading: "The records that decide value",
        paragraphs: [
          "On a custom yacht, the paperwork is part of the asset. A buyer should expect to review class certificates and the survey schedule, machinery hours and overhaul history, refit records with the yard and scope of each project, flag and registration documents, and the current management and crew arrangements.",
          "Refit history deserves particular attention. Lürssen runs its own refit and service business, and many large yachts return to specialist northern European yards for major work. A well-documented technical refit at a recognised yard can make an older yacht a stronger proposition than a newer one with gaps in its records.",
        ],
        table: {
          caption: "What to request before making an offer",
          columns: ["Document", "Why it matters"],
          rows: [
            ["Class certificates and survey schedule", "Shows whether the yacht is in class and when the next major survey falls due"],
            ["Machinery hours and overhaul records", "Indicates when engines and generators need major work"],
            ["Refit history (yard, scope, date)", "Separates cosmetic updates from technical renewal"],
            ["Flag and registration documents", "Affects where and how the yacht can be used, including for charter"],
            ["Crew and management arrangements", "Running a large custom yacht depends on continuity of crew and systems knowledge"],
          ],
          note: "A survey and sea trial by independent specialists remain essential whatever the documents show.",
        },
      },
      {
        heading: "Size, use and the running-cost question",
        paragraphs: [
          "Most Lürssen yachts sit well above the size where running costs, crew and berthing dominate the ownership decision. Buyers should budget for annual operation separately from the purchase price and test that budget against the specific yacht's crew size, insurance, maintenance plan and intended cruising programme.",
          "Use matters as much as size. A yacht intended for private family use, one intended to charter part of the year, and one intended for long-range voyages call for different layouts, crew structures and flag choices. Deciding this first narrows the search far more effectively than starting from the builder's name.",
        ],
      },
      {
        heading: "How masked profiles fit in",
        paragraphs: [
          "Builder names are withheld on masked profiles, because at this size naming the yard can be enough to identify the yacht and its owner. Profiles are therefore shown by build region. A German-built profile may or may not be a Lürssen; that is disclosed to a qualified buyer under the owner's terms, after the usual confidentiality steps.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a pre-owned Lürssen a good investment?",
        answer:
          "A yacht is best treated as a use asset, not an investment: running costs are significant and resale depends on the market at the time. What a strong builder, complete documentation and a recognised refit history do is protect resale appeal relative to comparable yachts.",
      },
      {
        question: "Can I find out which yacht a German-built profile is before signing anything?",
        answer:
          "No. The yacht's identity is disclosed only to a qualified buyer, under a non-disclosure agreement and on the owner's terms. That protects the owner and is standard practice for confidential sales at this level.",
      },
      {
        question: "Should a pre-owned Lürssen be refitted at Lürssen?",
        answer:
          "Not necessarily, but who carried out past work matters. Lürssen operates its own refit and service business, and other specialist yards also handle large custom yachts. What counts is the scope, quality and documentation of the work.",
      },
      {
        question: "How long does buying a large yacht take?",
        answer:
          "Once a suitable yacht is identified, offer, survey, sea trial and closing typically take weeks to a few months, depending on the yacht's location, survey findings and the flag and ownership structure. Finding the right yacht privately can take longer than the transaction itself.",
      },
    ],
    related: ["how-to-buy-a-superyacht", "buying-a-refitted-superyacht", "buying-a-pre-owned-feadship", "off-market-yacht-confidentiality"],
    inventoryLinks: [
      { href: "/lurssen-yachts-for-sale", label: "Lürssen yachts for sale" },
      { href: "/mega-yachts-for-sale", label: "Mega yachts for sale" },
      { href: "/superyachts-for-sale", label: "Superyachts for sale" },
      { href: "/request-private-access", label: "Register your criteria" },
    ],
    inventoryPreview: {
      heading: "Confidential German-built profiles",
      query: { buildRegion: "German Build", sort: "length-desc" },
      scope: "build-region",
      limit: 3,
      href: "/lurssen-yachts-for-sale",
      label: "See German-built opportunities",
    },
    sources: {
      links: [
        { label: "Lürssen Yachts: official site (new build, refit and services)", url: "https://www.luerssen-yachts.com" },
        { label: "Lürssen: locations of the group's yards", url: "https://www.karriere.luerssen.de/en/standorte" },
        { label: "MarineForum: 140 years of the Fr. Lürssen shipyard", url: "https://marineforum.online/en/140-years-of-fr-luerssen-shipyard" },
      ],
    },
    cta: SHIPYARD_CTA,
  },
  {
    slug: "buying-a-pre-owned-feadship",
    title: "Buying a Pre-Owned Feadship: A Buyer's Guide",
    metaTitle: "Pre-Owned Feadship: Buyer's Guide",
    metaDescription:
      "How to buy a pre-owned Feadship: how the Dutch yards work, why every hull is different, Feadship Approved, refit history and what to check first.",
    standfirst:
      "Every Feadship is a one-off. That makes the pre-owned market rewarding for a prepared buyer and confusing for anyone comparing yachts by name alone.",
    cluster: "Buying",
    hub: "shipyard",
    primaryKeyword: "pre-owned feadship buyer guide",
    readingMinutes: 8,
    published: PUBLISHED,
    updated: PUBLISHED,
    keyTakeaway:
      "Feadship builds only full-custom yachts, so no two pre-owned Feadships are directly comparable. A buyer should judge each hull on its own refit history, class status and records, check whether it carries the yard's Feadship Approved certification, and expect many sales to be handled privately through brokers rather than public listings.",
    intro: [
      "Feadship was formed in 1949 when Dutch yacht builders, led by the De Vries and Van Lent families, joined forces to sell their yachts abroad. The name stands for First Export Association of Dutch Shipbuilders. Today it builds full-custom superyachts at yards in Aalsmeer, Kaag, Makkum and Amsterdam, with design and naval architecture handled by De Voogt.",
      "For a buyer, the defining fact is that Feadship does not build standard models. Every yacht is a one-off, built over several years to one owner's brief. A pre-owned Feadship is therefore bought as an individual yacht with its own history, and the work lies in understanding that history.",
    ],
    answers: [
      {
        question: "What makes a pre-owned Feadship different from other used superyachts?",
        answer:
          "It is always a full-custom yacht. There is no model range to compare against, so price, condition and suitability depend entirely on the individual hull, its layout, its systems and how it has been maintained and refitted.",
      },
      {
        question: "What is Feadship Approved?",
        answer:
          "A Feadship programme for young pre-owned Feadships. A yacht that passes the yard's assessment receives a Certificate of Authenticity and the Feadship Approved seal, together with a post-resale warranty and continued support from Feadship's service network.",
      },
      {
        question: "Where should a pre-owned Feadship be refitted?",
        answer:
          "Feadship operates its own refit and services company and says major rebuilds are best done at its Dutch yards. Other specialist yards also carry out work. For a buyer, what matters is the scope of past refits, who did them and how well they are documented.",
      },
    ],
    sections: [
      {
        heading: "How Feadship builds, and why it matters to a buyer",
        paragraphs: [
          "Feadship is unusual in structure: historic family yards building under one name and sharing a single naval architecture and engineering centre. A typical project takes three to four years from first sketch to delivery, and the owner's brief shapes everything from hull form to interior.",
          "The upside for a pre-owned buyer is quality and consistency of engineering across very different yachts. The difficulty is that two Feadships of similar length can suit completely different owners. A buyer who starts from their own use case — family cruising, charter, long-range voyages — narrows the search faster than one who starts from the name.",
        ],
      },
      {
        heading: "Feadship Approved, refit and service support",
        paragraphs: [
          "Feadship has built a structured after-sales business around its fleet. Feadship Refit & Services handles refit, repair, engineering, parts and service, and a global service network supports yachts away from the Netherlands. For young pre-owned yachts, the Feadship Approved programme adds an assessment by the yard, a Certificate of Authenticity and a post-resale warranty.",
          "For a buyer this is useful, but it does not replace independent diligence. Treat a Feadship Approved yacht as one that has passed the builder's own assessment, then commission an independent survey and sea trial as you would for any yacht.",
        ],
        bullets: [
          "Ask whether the yacht is Feadship Approved and what the warranty covers.",
          "Request the refit history: which yard, what scope, when, and with what documentation.",
          "Check class status, survey schedule and machinery hours.",
          "Confirm the flag, registration and any charter licensing if you plan to charter.",
        ],
      },
      {
        heading: "Age, refit and value",
        paragraphs: [
          "Feadships have long service lives, and older hulls regularly return to the yards for substantial rebuilds. That makes the age of a pre-owned Feadship a poor guide to its condition on its own. A yacht with a recent, documented technical refit can be a better buy than a younger yacht whose major works are still ahead of her.",
          "The table below sets out how a buyer can weigh age against refit history when comparing candidates.",
        ],
        table: {
          caption: "Weighing age against refit history",
          columns: ["Candidate", "What to verify", "Buyer consideration"],
          rows: [
            ["Young yacht, no major refit yet", "Warranty status, Feadship Approved, service records", "Lower near-term works, but the first major refit is still ahead"],
            ["Mid-life yacht with recent technical refit", "Refit scope, yard, sign-off and class records", "Often the strongest value if the work is well documented"],
            ["Older yacht with cosmetic refresh only", "Machinery hours, systems age, survey findings", "Budget for technical renewal; cosmetic work does not reset it"],
          ],
          note: "Illustrative framework, not a valuation. Each yacht needs an independent survey.",
        },
      },
      {
        heading: "How pre-owned Feadships change hands",
        paragraphs: [
          "Feadship offers a resale brokerage for pre-owned Feadships, and many sales also run through independent brokers. At this level a large share of transactions are prepared confidentially: the yacht is presented to a short list of buyers' representatives under a non-disclosure agreement before any public marketing.",
          "A prepared buyer benefits most. A written brief, a representative who knows the owners' brokers, and evidence of funds put a buyer on the call list when the right yacht becomes available.",
        ],
      },
      {
        heading: "How masked profiles fit in",
        paragraphs: [
          "Builder names are withheld on masked profiles, because naming the yard of a custom superyacht can identify the yacht and its owner. Profiles are shown by build region instead. A Dutch-built profile may or may not be a Feadship; the builder is disclosed to a qualified buyer under the owner's terms.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does Feadship sell pre-owned yachts itself?",
        answer:
          "Feadship offers a resale brokerage for pre-owned Feadships alongside its refit and services business. Many pre-owned Feadships are also sold through independent brokers, often confidentially.",
      },
      {
        question: "Is an older Feadship worth considering?",
        answer:
          "Yes, if the records support it. Feadships are built for long service lives and older hulls are often rebuilt. The deciding factors are the technical refit history, class status and survey findings, not the launch year alone.",
      },
      {
        question: "Does Feadship Approved replace an independent survey?",
        answer:
          "No. It shows the yacht passed the builder's own assessment and adds a post-resale warranty, but a buyer should still commission an independent survey and sea trial.",
      },
      {
        question: "Can I learn which yacht a Dutch-built profile is before signing an NDA?",
        answer:
          "No. The identity of a masked yacht is shared only with a qualified buyer, under a non-disclosure agreement and the owner's terms.",
      },
    ],
    related: ["buying-a-refitted-superyacht", "how-to-buy-a-superyacht", "buying-a-pre-owned-lurssen", "yacht-survey-and-sea-trial-explained"],
    inventoryLinks: [
      { href: "/feadship-yachts-for-sale", label: "Feadship yachts for sale" },
      { href: "/superyachts-for-sale", label: "Superyachts for sale" },
      { href: "/yachts-for-sale-130-165-feet", label: "Yachts 130–165 feet" },
      { href: "/request-private-access", label: "Register your criteria" },
    ],
    inventoryPreview: {
      heading: "Confidential Dutch-built profiles",
      query: { buildRegion: "Dutch Build", sort: "length-desc" },
      scope: "build-region",
      limit: 3,
      href: "/feadship-yachts-for-sale",
      label: "See Dutch-built opportunities",
    },
    sources: {
      links: [
        { label: "Feadship: Refit & Services, Feadship Approved and resale", url: "https://feadship.nl/services" },
        { label: "Feadship: Refit & Services opens for business", url: "https://feadship.nl/en/press/feadship-refit-services-opens-for-business" },
        { label: "Burgess: Feadship shipyard profile", url: "https://www.burgessyachts.com/fr/build-a-yacht/shipyards/feadship%3B-feadship-c-van-lent-zonen%3B-feadship-de-vries%3B-feadship-royal-van-lent" },
      ],
    },
    cta: SHIPYARD_CTA,
  },
  {
    slug: "buying-a-pre-owned-benetti",
    title: "Buying a Pre-Owned Benetti: A Buyer's Guide",
    metaTitle: "Pre-Owned Benetti Yacht: Buyer's Guide",
    metaDescription:
      "How to buy a pre-owned Benetti: semi-custom versus custom, composite versus steel, how the Viareggio and Livorno yards differ and what to check first.",
    standfirst:
      "Benetti builds across a wider range than most superyacht yards, from composite semi-custom series to large custom steel yachts. That range is the key to buying one well.",
    cluster: "Buying",
    hub: "shipyard",
    primaryKeyword: "pre-owned benetti buyer guide",
    readingMinutes: 8,
    published: PUBLISHED,
    updated: PUBLISHED,
    keyTakeaway:
      "Benetti covers semi-custom composite series and large custom steel yachts, so the first decision is which kind of Benetti fits your use. Series yachts can be compared with sister ships, which makes condition and price easier to benchmark; custom yachts must be judged on their own records. Refit history matters for both.",
    intro: [
      "Benetti traces its history to 1873, when Lorenzo Benetti acquired a shipyard in Viareggio on the Tuscan coast. In 1985 the yard was acquired by Paolo Vitelli, founder of Azimut, forming what became the Azimut|Benetti Group. Today Benetti builds from Viareggio and Livorno.",
      "Unlike builders that work only to full-custom briefs, Benetti offers several product families alongside its custom work, from composite yachts to steel and aluminium yachts of 50 m and above. For a pre-owned buyer, knowing which family a yacht belongs to is the starting point for everything else.",
    ],
    answers: [
      {
        question: "What size range does Benetti cover?",
        answer:
          "Benetti builds from roughly 35.6 m (116 ft) to well beyond 100 m, across composite semi-custom families, steel and aluminium families and full-custom projects.",
      },
      {
        question: "Is a semi-custom Benetti easier to buy pre-owned?",
        answer:
          "In one respect, yes. Semi-custom yachts share a platform with sister ships, so a buyer can compare layout, condition and history across similar hulls. Full-custom Benettis have no direct comparison and must be judged on their own records.",
      },
      {
        question: "Where are pre-owned Benettis refitted?",
        answer:
          "Many go to specialist yards in Italy, including Lusben, the refit division of the Azimut|Benetti Group, which works in Viareggio and Livorno. What matters to a buyer is the documented scope and quality of past work, wherever it was done.",
      },
    ],
    sections: [
      {
        heading: "Semi-custom or custom: decide first",
        paragraphs: [
          "Benetti's semi-custom lines, introduced from the late 1990s, use established hull designs with a choice of layouts and finishes. They shortened build times compared with full-custom projects and created a fleet of related yachts. Its custom yachts, built mainly at Livorno, are one-offs in steel and aluminium.",
          "This split matters on the pre-owned market. With a semi-custom yacht, a buyer can benchmark against sister ships and learn from how others in the series have aged. With a custom yacht, the buyer is assessing a single project and relies far more on its documentation and survey.",
        ],
        table: {
          caption: "Semi-custom versus custom Benetti, from a buyer's view",
          columns: ["", "Semi-custom series", "Full custom"],
          rows: [
            ["Comparison", "Sister ships give a benchmark", "No direct comparison"],
            ["Typical construction", "Composite, or steel and aluminium", "Steel and aluminium"],
            ["Main diligence focus", "Condition versus sisters, options fitted, refit history", "Full records, class status, systems and refit history"],
            ["Where built", "Viareggio (composite) or Livorno", "Mainly Livorno"],
          ],
          note: "A general framework; check the individual yacht's build specification.",
        },
      },
      {
        heading: "Composite or steel",
        paragraphs: [
          "Benetti's composite yachts are built in Viareggio and its larger steel and aluminium yachts in Livorno. Hull material changes the diligence. On a composite yacht, the survey looks closely at laminate condition and any repairs. On a steel yacht, the survey looks at coatings, corrosion and the condition of steelwork in hard-to-reach areas.",
          "Material also affects use and running costs: larger steel displacement yachts are generally built for range and volume, while composite yachts in the lower part of the range tend to be lighter and simpler to run. Decide how you will use the yacht before deciding which construction suits you.",
        ],
      },
      {
        heading: "What to check before an offer",
        paragraphs: [
          "As with any large yacht, the documents tell much of the story. A buyer should expect to review the build specification and options fitted, class certificates and survey schedule, machinery hours and overhaul records, refit history with yard and scope, and flag and registration documents.",
        ],
        bullets: [
          "Identify the product family and hull number, and compare with sister ships where they exist.",
          "Request refit records, including any work by Lusben or other specialist yards.",
          "Check class status and when the next major survey falls due.",
          "Commission an independent survey and sea trial before the deposit becomes non-refundable.",
        ],
      },
      {
        heading: "How pre-owned Benettis change hands",
        paragraphs: [
          "Benetti's larger fleet means more pre-owned Benettis reach the open market than one-off custom builders' yachts. Even so, many sales in the upper size range are prepared privately, presented first to buyers' representatives under a non-disclosure agreement.",
          "A buyer with a written brief, a representative and evidence of funds sees more of that market. For semi-custom series, an experienced representative will also know which sister ships have been refitted and how they have been maintained.",
        ],
      },
      {
        heading: "How masked profiles fit in",
        paragraphs: [
          "Builder names are withheld on masked profiles to protect the owner. Profiles are shown by build region. An Italian-built profile may or may not be a Benetti — Italy has several large yacht builders — and the builder is disclosed to a qualified buyer under the owner's terms.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the Azimut|Benetti Group?",
        answer:
          "The group formed after Azimut founder Paolo Vitelli acquired Benetti in 1985. It includes the Azimut and Benetti brands and services such as Lusben, its refit and repair division.",
      },
      {
        question: "Is a composite Benetti cheaper to run than a steel one?",
        answer:
          "Generally, smaller composite yachts are simpler to run than large steel displacement yachts, mostly because of size, crew and systems. Running costs depend on the specific yacht and how it is used, so budget against the individual yacht.",
      },
      {
        question: "Does a semi-custom Benetti hold its value better?",
        answer:
          "No general rule applies. Comparable sister ships make pricing more transparent, which helps both buyer and seller. Condition, refit history and documentation decide value for any individual yacht.",
      },
      {
        question: "Can I learn which yacht an Italian-built profile is before signing an NDA?",
        answer:
          "No. The identity of a masked yacht is disclosed only to a qualified buyer, under a non-disclosure agreement and the owner's terms.",
      },
    ],
    related: ["how-to-buy-a-10-million-dollar-yacht", "buying-a-refitted-superyacht", "buying-a-pre-owned-feadship", "yacht-survey-and-sea-trial-explained"],
    inventoryLinks: [
      { href: "/benetti-yachts-for-sale", label: "Benetti yachts for sale" },
      { href: "/superyachts-for-sale", label: "Superyachts for sale" },
      { href: "/yachts-for-sale-100-130-feet", label: "Yachts 100–130 feet" },
      { href: "/request-private-access", label: "Register your criteria" },
    ],
    inventoryPreview: {
      heading: "Confidential Italian-built profiles",
      query: { buildRegion: "Italian Build", sort: "length-desc" },
      scope: "build-region",
      limit: 3,
      href: "/benetti-yachts-for-sale",
      label: "See Italian-built opportunities",
    },
    sources: {
      links: [
        { label: "Azimut|Benetti Group: company history", url: "https://www.azimutbenetti.com/about-us" },
        { label: "Benetti Yachts: yacht families", url: "https://benettiyachts.it/yachts" },
        { label: "Lusben: refit and repair since 1956", url: "https://lusben.com/en/about" },
        { label: "YachtBuyer: Benetti history and heritage", url: "https://www.yachtbuyer.com/en-us/benetti/heritage" },
      ],
    },
    cta: SHIPYARD_CTA,
  },
];

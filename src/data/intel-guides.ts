/**
 * Buyer Intelligence Hub guides.
 *
 * Each guide has an evidence pack in research/intel/<slug>.json and must pass
 * `npm run intel:qa` before its `status: "draft"` is removed. Facts come from
 * the pack; the analysis, comparisons and buyer conclusions are our own.
 */
import type { Article } from "@/data/articles";

const PUBLISHED = "2026-12-05";
const OWNER_SALE_PUBLISHED = "2026-12-24";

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
  {
    slug: "buying-a-yacht-for-sale-by-owner",
    title: "Yachts for Sale by Owner: A Buyer's Guide",
    metaTitle: "Yachts for Sale by Owner: How to Buy Safely",
    metaDescription:
      "How buying a yacht directly from its owner works: proof of title, liens, deposit, survey and closing, plus the warning signs that should stop a deal.",
    standfirst:
      "Buying straight from the owner removes a middleman. It also removes the person who normally checks the paperwork and holds the money. Here is how to replace both.",
    cluster: "Buying",
    hub: "off-market",
    primaryKeyword: "yachts for sale by owner",
    readingMinutes: 8,
    published: OWNER_SALE_PUBLISHED,
    updated: OWNER_SALE_PUBLISHED,
    keyTakeaway:
      "A yacht for sale by owner is sold without a listing broker. The yacht may be just as good, but the buyer has to arrange the safeguards: proof that the seller owns it, a search for mortgages and liens, a written contract, a neutral escrow holder for the deposit, and an independent survey.",
    intro: [
      "Some owners sell their own yacht. They may want to save the commission, already know a likely buyer, or simply prefer to handle the conversation themselves. For a buyer, that can mean direct answers from the person who knows the boat best.",
      "What changes is who does the checking. In a brokered sale, a broker usually gathers the documents, holds the deposit and runs the closing. In an owner sale, nobody does those jobs unless you arrange it. This guide covers what to arrange, and in what order.",
    ],
    answers: [
      {
        question: "What does 'for sale by owner' mean for a yacht?",
        answer:
          "It means the owner is selling the yacht directly, without appointing a broker to list it. The yacht may be advertised openly or offered quietly to people the owner knows. The phrase describes who is selling. It says nothing about price, condition or whether the title is clear.",
      },
      {
        question: "Is it legal to buy a yacht directly from the owner?",
        answer:
          "Yes. In Florida, for example, state law requires a licence to broker yachts for other people but exempts a person who sells their own yacht. Rules differ elsewhere, so confirm the position where the yacht is located and registered.",
      },
      {
        question: "Who holds the deposit when there is no broker?",
        answer:
          "Nobody, unless the parties appoint someone. A buyer should ask for a neutral holder, such as a maritime lawyer or an escrow or documentation company, under written release terms. Paying the deposit straight into the owner's personal account leaves the buyer relying on the owner to give it back.",
      },
    ],
    sections: [
      {
        heading: "By owner, off-market or brokered: what is the difference?",
        paragraphs: [
          "These terms are often mixed up, but they answer different questions. 'By owner' tells you who is selling. 'Off-market' tells you how widely the sale is known. An owner can sell directly and advertise everywhere, and a broker can sell a yacht that is never advertised at all.",
        ],
        table: {
          caption: "Three ways a pre-owned yacht can be sold",
          columns: ["", "For sale by owner", "Public broker listing", "Off-market sale"],
          rows: [
            ["Who you deal with", "The owner", "The listing broker", "The owner's representative"],
            ["Is it advertised?", "Often, on classified sites or by word of mouth", "Yes, on listing portals", "No, shown selectively"],
            ["Who gathers documents", "The buyer has to ask", "Usually the broker", "Usually the representative"],
            ["Who holds the deposit", "Must be agreed", "Usually the broker's escrow account", "Must be agreed in the contract"],
            ["When identity is shared", "Usually at once", "Usually at once", "In stages, often after an NDA"],
          ],
          note: "Typical practice, not a rule. Confirm each point for the yacht in front of you.",
        },
      },
      {
        heading: "Step 1: Confirm the seller can sell",
        paragraphs: [
          "Start here, before you travel or talk about price. Ask for the current registration and the bill of sale that shows how the seller acquired the yacht. The name on both should match the person you are dealing with.",
          "Many larger yachts belong to a company rather than a person. In that case, ask for proof that the company exists and that the person signing has authority to act for it. If there are co-owners, every one of them needs to sign.",
          "Registration is not always proof of ownership. The Royal Yachting Association notes that the UK's Small Ships Register, for example, does not give legal proof of who owns a boat. Ask for the chain of past bills of sale as well.",
        ],
      },
      {
        heading: "Step 2: Search for mortgages and liens",
        paragraphs: [
          "Debts can follow a yacht to its new owner. For a yacht documented with the US Coast Guard, order an abstract of title from the National Vessel Documentation Center. It is a historical record of the ownership transfers, mortgages and lien notices filed against the vessel.",
          "Treat a clean abstract as good news, not as the final word. It shows only what has been filed, and a yard, crew or supplier claim may not appear. Ask the seller for recent yard, marina and crew statements, and have the contract say that the yacht is sold free of debts.",
          "If there is a mortgage, involve the lender early. The usual solution is for part of the purchase money to go straight to the lender, which then releases its claim. Agree the sequence in writing before anyone transfers funds.",
        ],
      },
      {
        heading: "Step 3: Put the deal and the deposit in writing",
        paragraphs: [
          "A verbal deal can be binding and still be impossible to prove. Use a written purchase agreement, prepared or reviewed by a maritime lawyer who acts for you and not for the seller.",
          "The deposit is where owner sales most often need extra care. A licensed Florida broker must place funds from a transaction in a trust account. A private owner selling their own yacht is not a broker, so that protection does not apply automatically. Name a neutral holder in the contract instead.",
        ],
        bullets: [
          "The full legal names of buyer and seller, and the yacht's name, hull number and official number.",
          "The price, the deposit, who holds it and exactly when it is returned.",
          "Your right to withdraw after an unsatisfactory survey or sea trial.",
          "A list of what is included, such as tenders, toys, spares and electronics.",
          "Who carries the risk and insurance until closing, and where closing takes place.",
        ],
      },
      {
        heading: "Step 4: Survey, sea trial and closing",
        paragraphs: [
          "Choose and pay your own surveyor. An old report supplied by the seller is useful background, but it was written for someone else at another time. Include a haul-out, an engine inspection and a sea trial with the owner or captain present.",
          "At closing, the signed bill of sale, the releases for any mortgage and the money should change hands together. For a US-documented yacht, the seller's signature on the Coast Guard bill of sale must be notarised. File it promptly: the form itself warns that an unfiled sale may not hold against other people.",
          "Tax depends on where the yacht is delivered, where it will be used and how you will own it. Get advice before you agree a closing location, not after.",
        ],
      },
      {
        heading: "Warning signs that should stop you",
        paragraphs: [
          "Most owners are honest and simply unused to selling a yacht. The signs below do not prove fraud, but each is a reason to pause until you have a clear answer.",
        ],
        bullets: [
          "The seller's name does not match the registration, or the explanation keeps changing.",
          "You are asked to pay a deposit before seeing the yacht or its papers.",
          "The seller refuses an independent survey, a sea trial or a neutral escrow holder.",
          "Bank details arrive or change by email. Always confirm them by phone on a number you already had.",
          "The price is far lower than similar yachts and there is pressure to decide today.",
        ],
      },
      {
        heading: "When a representative is worth having",
        paragraphs: [
          "Buying direct can work well when the yacht is modest in size, the title is simple and you have bought a boat before. The case for a representative grows with the price, a foreign flag, a company owner or a mortgage.",
          "A buyer's representative can also reach owners who would sell but have never advertised. Those yachts will not appear in a search for owner listings, because the owner has chosen not to be found that way.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a yacht cheaper when it is sold by the owner?",
        answer:
          "Not necessarily. The owner may save a commission, but nothing obliges them to pass that on, and many owners price from what they have spent. Compare with similar yachts and let the survey findings guide your offer.",
      },
      {
        question: "Can I find large yachts for sale by owner?",
        answer:
          "Direct owner sales are easier to find among smaller boats. Owners of larger yachts often use a broker or a private representative, because of crew, flag and company ownership. If you are looking for a larger yacht without a public listing, a private search is usually the more practical route.",
      },
      {
        question: "Do I need a lawyer to buy a yacht from its owner?",
        answer:
          "It is not always required by law, but it is sensible. Without a broker, nobody else is responsible for the contract, the title search or the closing documents. A maritime lawyer in the country of registration can cover all three.",
      },
      {
        question: "What documents should the owner give me?",
        answer:
          "Ask for the registration, past bills of sale, builder's certificate if available, mortgage details, tax or VAT evidence, class and flag certificates where relevant, engine and maintenance records, recent yard invoices and an inventory.",
      },
      {
        question: "Does OffMarketYacht list yachts for sale by owner?",
        answer:
          "We are not a classifieds site. We work with confidential opportunities, shown as masked profiles, where the identity is disclosed to a qualified buyer under the owner's terms. If you tell us what you are looking for, we can search privately for it.",
      },
    ],
    related: [
      "how-to-buy-a-yacht-privately",
      "yacht-survey-and-sea-trial-explained",
      "yacht-purchase-process-united-states",
      "how-to-sell-a-yacht-privately",
    ],
    inventoryLinks: [
      { href: "/off-market-yachts", label: "Browse private opportunities" },
      { href: "/private-yachts-for-sale", label: "Private yachts for sale" },
      { href: "/yachts-for-sale-florida", label: "Yachts for sale in Florida" },
      { href: "/request-private-access", label: "Start a private search" },
    ],
    sources: {
      links: [
        { label: "Florida Statutes, Chapter 326: Yacht and Ship Brokers' Act", url: "https://www.flsenate.gov/Laws/Statutes/2026/Chapter326/All" },
        { label: "US Coast Guard NVDC: instructions and forms", url: "https://www.dco.uscg.mil/Our-Organization/Assistant-Commandant-for-Prevention-Policy-CG-5P/Inspections-Compliance-CG-5PC-/National-Vessel-Documentation-Center/Instructions-and-Forms/" },
        { label: "Royal Yachting Association: buying a second-hand boat", url: "https://www.rya.org.uk/members-legal-advice/buying-owning/boat-buying-made-easy/" },
        { label: "Royal Yachting Association: tips for buying or selling a boat", url: "https://www.rya.org.uk/members-legal-advice/buying-owning/tips-for-buying-or-selling-a-boat/" },
      ],
      notes: [
        "General information, not legal or tax advice. Title, lien and licensing rules depend on the yacht's flag and location.",
      ],
    },
    cta: {
      title: "Looking for a yacht that is not advertised?",
      body: "Tell us the size, type and budget you have in mind. We search the private market and come back with what is genuinely there, under the owner's terms.",
    },
  },
  {
    slug: "how-to-sell-a-yacht-privately",
    title: "How to Sell a Yacht Privately",
    metaTitle: "Selling a Yacht Privately: An Owner's Guide",
    metaDescription:
      "How to sell a yacht privately, step by step: documents, asking price, who sees what and when, checking buyers, and closing without a public listing.",
    standfirst:
      "A private sale lets you test interest without telling the whole market. It works when the yacht is prepared, the price is honest and information is released in stages.",
    cluster: "Process",
    hub: "ownership",
    primaryKeyword: "selling a yacht privately",
    readingMinutes: 8,
    published: OWNER_SALE_PUBLISHED,
    updated: OWNER_SALE_PUBLISHED,
    keyTakeaway:
      "To sell a yacht privately, prepare the ownership and maintenance file first, set an asking price you can support with evidence, and show the yacht only to buyers who have been checked. Share details in stages, keep the deposit with a neutral holder, and close with a signed bill of sale and cleared debts.",
    intro: [
      "Owners choose a private sale for different reasons. Some do not want crew, guests or business contacts to know. Some want to learn what buyers think before committing to a public campaign. Others simply do not want strangers on board every weekend.",
      "A private sale can meet all of those aims, but it has a cost: fewer people will see the yacht. This guide explains how to prepare, how to control what is shared, and when a public listing would serve you better.",
    ],
    answers: [
      {
        question: "Can I sell my yacht without a broker?",
        answer:
          "In many places, yes. Florida law, for example, requires a licence to sell yachts for other people but not to sell your own. Selling alone means you also take on the jobs a broker normally does: checking buyers, arranging viewings, holding the process together and preparing the closing.",
      },
      {
        question: "What is the difference between selling privately and selling by owner?",
        answer:
          "Selling by owner means you act without a broker, even if you advertise publicly. Selling privately means the yacht is not advertised, whether you act alone or through a representative. You can do one, the other or both.",
      },
      {
        question: "Does a private sale achieve a better price?",
        answer:
          "There is no reliable evidence that it does, in either direction. A private sale protects discretion and avoids a public price history. A public listing reaches more buyers. The right choice depends on which matters more to you.",
      },
    ],
    sections: [
      {
        heading: "Decide whether private is the right route",
        paragraphs: [
          "The choice is not permanent, but the order matters. You can try a private sale first and list publicly later. You cannot take back a public listing once buyers have seen the yacht, its price and how long it has been waiting.",
        ],
        table: {
          caption: "Private sale or public listing: which suits you?",
          columns: ["Your situation", "Private sale", "Public listing"],
          rows: [
            ["You want crew and contacts not to know", "Good fit", "Poor fit"],
            ["You need to sell by a fixed date", "Risky, fewer buyers see it", "Better fit"],
            ["You are unsure about the price", "Lets you test quietly", "The asking price becomes visible"],
            ["The yacht is a popular production model", "Possible", "Often better, buyers search by model"],
            ["The yacht is rare or custom", "Good fit, the likely buyers are few", "Possible"],
          ],
          note: "A general guide. Many owners start privately and set a date to review the decision.",
        },
      },
      {
        heading: "Prepare the file before you speak to a buyer",
        paragraphs: [
          "Serious buyers and their lawyers ask for the same papers every time. A complete file keeps a deal moving. A missing bill of sale or an unexplained mortgage can end one, often after weeks of work.",
          "Order your own title record too. For a US-documented yacht, that is the abstract of title from the Coast Guard's National Vessel Documentation Center. Old mortgages sometimes still show as open because nobody filed the release. It is easier to fix that now than in the week of closing.",
        ],
        bullets: [
          "Ownership: registration, past bills of sale, builder's certificate and company papers if a company owns the yacht.",
          "Debts: the lender's name, the balance and how the mortgage will be released.",
          "Tax: the original invoice and proof of VAT or import status.",
          "Condition: engine and generator hours, service records, class and flag certificates, refit invoices.",
          "Inventory: what is included, and just as clearly, what is not.",
        ],
      },
      {
        heading: "Set an asking price you can explain",
        paragraphs: [
          "What you paid and what you spent on the last refit matter to you more than to a buyer. A buyer compares your yacht with others of similar size, age, builder and condition. Start with those, then adjust for engine hours, survey dates and work that will soon be due.",
          "Remember that published asking prices are not sale prices. Ask at least one broker or valuer with recent experience of similar yachts, and ask how they reached the figure. Be careful with a high number offered mainly to win your business.",
          "Consider a survey of your own before you sell. You will learn what the buyer's surveyor is likely to find, and you can repair it, price it in or disclose it in advance.",
        ],
      },
      {
        heading: "Release information in stages",
        paragraphs: [
          "Discretion comes from deciding in advance who learns what, and when. Rare features, a home port or a recognisable photo can identify a yacht as surely as its name, so check those as well.",
        ],
        table: {
          caption: "A simple disclosure plan",
          columns: ["Stage", "What the buyer sees", "What you need first"],
          rows: [
            ["1. First contact", "Size, type, age range and general region", "The buyer's name and what they are looking for"],
            ["2. Serious interest", "Name, builder, photos and specification", "A signed NDA and evidence of funds"],
            ["3. Viewing", "The yacht itself, by appointment", "Your approval of the buyer and the date"],
            ["4. Offer accepted", "Maintenance, class and ownership records", "A signed contract and a deposit with a neutral holder"],
          ],
          note: "Adjust the stages to the yacht. The principle is that each step is your decision.",
        },
      },
      {
        heading: "Check the buyer as carefully as they check the yacht",
        paragraphs: [
          "Every viewing costs time and a little privacy. Before you share the yacht's identity, find out who the buyer is, whether they are acting for someone else, how they intend to pay and when they want to complete. A genuine buyer expects these questions.",
          "Proof of funds should come from a bank, lawyer or recognised adviser, and you should confirm it with them directly. Be wary of anyone who offers more than you asked, sends an overpayment and requests a refund, or wants the yacht moved before the money has cleared.",
        ],
      },
      {
        heading: "From offer to closing",
        paragraphs: [
          "Once a price is agreed, put it in a written contract. The Royal Yachting Association recommends a written sale agreement for every boat purchase, because verbal terms are hard to prove. The contract should cover the deposit, survey, sea trial, inventory, closing place and what happens if either side withdraws.",
          "The buyer will then survey and test the yacht, and may ask for repairs or a lower price. Decide in advance what you would accept. If there is a mortgage, agree with the lender how it will be repaid from the sale money.",
          "At closing, you sign the bill of sale and the money is released. For a US-documented yacht, your signature must be acknowledged by a notary, and a mortgage release has to be completed by the lender, not by you. Keep copies, then cancel insurance, berth and crew arrangements only after ownership has passed.",
        ],
      },
      {
        heading: "What a representative does, and what it costs",
        paragraphs: [
          "A representative puts distance between you and the market. They answer first questions without naming you, check buyers, manage the disclosure stages and keep the deal moving. In return, they are paid a commission, which should be agreed in writing before any work starts.",
          "With OffMarketYacht, a first enquiry publishes nothing. We do not circulate the yacht, contact your crew or marina, or disclose your identity without your separate instruction for each. We also do not put a value on a yacht from a web form, because a figure without an inspection would not be worth much.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does it take to sell a yacht privately?",
        answer:
          "It varies too much for an honest average. A yacht with complete papers, a realistic price and a buyer already looking can move quickly. A rare yacht may wait for the right person. Set a review date at the start so that you decide the next step calmly.",
      },
      {
        question: "Do I pay tax when I sell my yacht?",
        answer:
          "It depends on where you live, how the yacht is owned and how it has been used. In the UK, the RYA notes that VAT is not charged on a second-hand boat sold between private individuals. Company ownership or charter use can change the answer, so ask a tax adviser before you accept an offer.",
      },
      {
        question: "Can I sell a yacht that still has a mortgage?",
        answer:
          "Yes, with the lender involved. Commonly, part of the buyer's money is paid straight to the lender, and the lender then releases its claim. Tell the buyer early. A mortgage is routine, but one discovered late damages trust.",
      },
      {
        question: "Should I tell the crew that the yacht is for sale?",
        answer:
          "That is your decision, and timing matters. Crew who hear it from someone else may leave. Many owners tell the captain first, once a serious buyer needs a viewing, and brief the rest of the crew when a contract is signed.",
      },
      {
        question: "What happens if a private sale does not work?",
        answer:
          "You can still list the yacht publicly. Because it was never advertised, there is no public record of an earlier price or of time on the market. Use what buyers told you to review the price and the presentation first.",
      },
    ],
    related: [
      "off-market-vs-public-yacht-listings",
      "off-market-yacht-confidentiality",
      "how-yacht-pocket-listings-work",
      "buying-a-yacht-for-sale-by-owner",
    ],
    inventoryLinks: [
      { href: "/sell-your-yacht-privately", label: "Sell your yacht privately" },
      { href: "/owner-representation", label: "Owner representation" },
      { href: "/off-market-yachts", label: "See how masked profiles look" },
    ],
    sources: {
      links: [
        { label: "Florida Statutes, Chapter 326: Yacht and Ship Brokers' Act", url: "https://www.flsenate.gov/Laws/Statutes/2026/Chapter326/All" },
        { label: "US Coast Guard NVDC: exchange and transfer of documentation (PDF)", url: "https://www.dco.uscg.mil/Portals/9/DCO%20Documents/NVDC/Instructions/EXCHANGE_REINSTATEMENT_RETURN%20TO%20DOCUMENTATION%2006-2026.pdf" },
        { label: "Royal Yachting Association: tips for buying or selling a boat", url: "https://www.rya.org.uk/members-legal-advice/buying-owning/tips-for-buying-or-selling-a-boat/" },
      ],
      notes: [
        "General information, not legal or tax advice. Rules depend on the yacht's flag, its location and how it is owned.",
      ],
    },
    cta: {
      title: "Thinking about selling, quietly?",
      body: "Start with a confidential conversation. Nothing is published or shared from a first enquiry, and every later step needs your approval.",
      primary: { href: "/sell-your-yacht-privately", label: "Sell Your Yacht Privately" },
      secondary: { href: "/owner-representation", label: "How We Represent Owners" },
    },
  },
];

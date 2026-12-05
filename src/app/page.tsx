import type { Metadata } from "next";

import HomePage from "@/components/HomePage";
import { languageAlternates } from "@/lib/i18n";
import { SITE } from "@/lib/site";

// The homepage keeps the root layout's title and description; it only adds
// the links to its translated versions.
export const metadata: Metadata = {
  alternates: { canonical: SITE.url, languages: languageAlternates("/") },
};

export default HomePage;

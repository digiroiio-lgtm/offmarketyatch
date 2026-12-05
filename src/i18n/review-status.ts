import type { SupportedLocale } from "@/lib/i18n";

/**
 * A locale is indexable only after its complete translation catalog exists
 * and a native-language reviewer has approved the public experience.
 * Keep all first-wave locales in draft until that sign-off is complete.
 */
export const TRANSLATION_REVIEW_STATUS: Record<SupportedLocale, "draft" | "approved"> = {
  it: "draft",
  de: "approved",
  fr: "draft",
  ar: "draft",
};

/**
 * Pages a ready locale may index, as English internal paths. A locale being
 * approved does not make every page indexable: a page whose own copy is not
 * fully translated would be a half-English duplicate, so it stays noindex,
 * out of hreflang and out of the sitemap until it is listed here.
 */
export const PUBLISHED_PATHS: Partial<Record<SupportedLocale, string[]>> = {
  de: [
    "/",
    "/off-market-yachts",
    "/sell-your-yacht-privately",
    "/contact",
    "/off-market-yachts-for-sale",
    "/motor-yachts-for-sale",
    "/sailing-yachts-for-sale",
    "/catamarans-for-sale",
    "/superyachts-for-sale",
    "/mega-yachts-for-sale",
    "/luxury-yachts-for-sale",
    "/lurssen-yachts-for-sale",
    "/feadship-yachts-for-sale",
    "/benetti-yachts-for-sale",
    "/yachts-for-sale-turkey",
    "/yachts-for-sale-croatia",
    "/yachts-for-sale-spain",
    "/private-market-intelligence/how-much-does-a-superyacht-cost",
  ],
};

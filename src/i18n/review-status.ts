import type { SupportedLocale } from "@/lib/i18n";

/**
 * A locale is indexable only after its complete translation catalog exists
 * and a native-language reviewer has approved the public experience.
 * Keep all first-wave locales in draft until that sign-off is complete.
 */
export const TRANSLATION_REVIEW_STATUS: Record<SupportedLocale, "draft" | "approved"> = {
  it: "draft",
  de: "draft",
  fr: "draft",
  ar: "draft",
};

"use client";

import LocaleLink from "@/components/LocaleLink";
import { useLocale } from "@/components/LocaleProvider";
import { track } from "@/lib/analytics";
import { t } from "@/lib/i18n";

/**
 * The call to action placed right under an article's key takeaway, so a
 * reader who got the answer has an obvious next step before scrolling on.
 * Links keep the reader's locale; the secondary label arrives already
 * translated from the server-rendered article.
 */
export default function ArticleCTA({
  slug,
  primary,
  secondary,
}: {
  slug: string;
  /** Replaces "Request Private Access" on a guide written for owners. */
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  const locale = useLocale();
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <LocaleLink
        href={primary?.href ?? "/request-private-access"}
        className="btn-primary"
        onClick={
          primary
            ? undefined
            : () => track("request_access_click", { form: "article_cta", article: slug })
        }
      >
        {primary?.label ?? t(locale, "Request Private Access")}
      </LocaleLink>
      {secondary && (
        <LocaleLink href={secondary.href} className="btn-secondary">
          {secondary.label}
        </LocaleLink>
      )}
    </div>
  );
}

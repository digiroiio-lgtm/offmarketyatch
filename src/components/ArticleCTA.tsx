"use client";

import Link from "next/link";

import { track } from "@/lib/analytics";

/**
 * The call to action placed right under an article's key takeaway, so a
 * reader who got the answer has an obvious next step before scrolling on.
 */
export default function ArticleCTA({
  slug,
  secondary,
}: {
  slug: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <Link
        href="/request-private-access"
        className="btn-primary"
        onClick={() => track("request_access_click", { form: "article_cta", article: slug })}
      >
        Request Private Access
      </Link>
      {secondary && (
        <Link href={secondary.href} className="btn-secondary">
          {secondary.label}
        </Link>
      )}
    </div>
  );
}

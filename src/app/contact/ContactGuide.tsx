"use client";

import LocaleLink from "@/components/LocaleLink";
import { useLocale } from "@/components/LocaleProvider";
import { t } from "@/lib/i18n";

const PATHS = [
  {
    title: "Buyers",
    body: "Tell us your budget ceiling, length range and cruising area. We search the private market and tell you what we find, including when nothing fits.",
    href: "/request-private-access",
    label: "Request Private Access",
  },
  {
    title: "Owners",
    body: "Discuss a private sale without a public listing. Your yacht is not published or circulated without your instruction.",
    href: "/sell-your-yacht-privately",
    label: "Sell Privately",
  },
  {
    title: "Brokers",
    body: "Cooperation on mandates and buyer requirements, handled without naming your client.",
    href: "/yacht-brokers",
    label: "Broker Cooperation",
  },
] as const;

/** Substance for the contact page: who to write as, and what makes a useful first message. */
export default function ContactGuide() {
  const locale = useLocale();
  return (
    <section className="section border-t border-line">
      <div className="container-site">
        <h2 className="display text-[26px] text-ink sm:text-[30px]">
          {t(locale, "Which route fits your enquiry")}
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-muted">
          {t(
            locale,
            "A member of our team reads each message and replies directly, by email or phone. The more specific the first message, the more useful the first reply: budget, length range, new or used, and where you plan to cruise."
          )}
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {PATHS.map((path) => (
            <div key={path.href} className="border border-line bg-paper-raised p-6">
              <h3 className="label-mono text-accent">{t(locale, path.title)}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{t(locale, path.body)}</p>
              <LocaleLink
                href={path.href}
                className="mt-4 inline-block text-[15px] text-ink underline decoration-accent underline-offset-4 hover:text-accent"
              >
                {t(locale, path.label)}
              </LocaleLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import LocaleLink from "@/components/LocaleLink";
import { notFound } from "next/navigation";

import AnswerBlock from "@/components/AnswerBlock";
import ArticleCTA from "@/components/ArticleCTA";
import Breadcrumb from "@/components/Breadcrumb";
import FAQSection from "@/components/FAQSection";
import DataTable from "@/components/DataTable";
import FinalCTA from "@/components/FinalCTA";
import GuideContents, { guideEntries, sectionId } from "@/components/GuideContents";
import KeyTakeaway from "@/components/KeyTakeaway";
import OpportunityGrid from "@/components/OpportunityGrid";
import SourcesNote from "@/components/SourcesNote";
import SchemaOrg from "@/components/SchemaOrg";
import { ARTICLES, getArticle } from "@/data/articles";
import { getOpportunities } from "@/lib/opportunities";
import { articleSchema, breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";
import type { PublicOpportunity } from "@/lib/types";

/** Distance of a profile's published price range from a target budget. */
function priceDistance(opportunity: PublicOpportunity, target: number): number {
  const low = opportunity.priceMin ?? opportunity.priceMax;
  const high = opportunity.priceMax ?? opportunity.priceMin;
  if (low === null || high === null) return Number.POSITIVE_INFINITY;
  return Math.abs((low + high) / 2 - target);
}

/*
  Regenerable on demand, so a cache invalidation can never leave the cluster
  permanently 404. A slug with no article still 404s below.
*/
export const dynamicParams = true;

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata(
  props: PageProps<"/private-market-intelligence/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const article = getArticle(slug, { includeDrafts: true });
  if (!article) return {};

  return pageMetadata({
    // A draft is reviewable at its URL but never indexed.
    noindex: article.status === "draft",
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/private-market-intelligence/${article.slug}`,
    ogType: "article",
    publishedTime: article.published,
    modifiedTime: article.updated,
  });
}

export default async function ArticlePage(
  props: PageProps<"/private-market-intelligence/[slug]">
) {
  const { slug } = await props.params;
  const article = getArticle(slug, { includeDrafts: true });
  if (!article) notFound();

  const path = `/private-market-intelligence/${article.slug}`;
  const related = article.related
    .map((relatedSlug) => getArticle(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const preview = article.inventoryPreview;
  const previewMatches = preview ? getOpportunities(preview.query) : [];
  if (preview?.nearPrice !== undefined) {
    const target = preview.nearPrice;
    previewMatches.sort((a, b) => priceDistance(a, target) - priceDistance(b, target));
  }
  const previewCards = preview ? previewMatches.slice(0, preview.limit) : [];

  return (
    <>
      <SchemaOrg
        schema={[
          breadcrumbSchema([
            { name: "Private Market Intelligence", path: "/private-market-intelligence" },
            { name: article.title, path },
          ]),
          articleSchema({
            headline: article.title,
            description: article.keyTakeaway ?? article.metaDescription,
            path,
            published: article.published,
            modified: article.updated,
          }),
          faqSchema(article.faqs),
        ]}
      />

      <Breadcrumb
        items={[
          { label: "Intelligence", href: "/private-market-intelligence" },
          { label: article.title },
        ]}
      />

      <article>
        <header className="section-tight border-b border-line">
          <div className="container-prose">
            <p className="label-mono text-accent">{article.cluster}</p>
            <h1 className="display mt-5 text-[36px] text-ink sm:text-[46px]">
              {article.title}
            </h1>
            <p className="mt-5 text-[18px] leading-relaxed text-ink-muted">
              {article.standfirst}
            </p>
            <p className="label-mono mt-7 text-ink-faint">
              {article.readingMinutes} min read · Updated{" "}
              <time dateTime={article.updated}>
                {new Date(article.updated).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </p>
          </div>
        </header>

        <div className="section-tight">
          {article.keyTakeaway && (
            <div className="container-prose mb-10">
              <KeyTakeaway text={article.keyTakeaway} />
              <ArticleCTA
                slug={article.slug}
                primary={article.cta?.primary}
                secondary={
                  article.cta?.secondary ??
                  article.inventoryLinks.find((link) => link.href !== "/request-private-access")
                }
              />
            </div>
          )}
          <div className="container-prose prose-editorial">
            {article.intro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div className="container-prose mt-10">
            <GuideContents heading="In this guide" entries={guideEntries(article.sections, article.faqs)} />
          </div>
        </div>

        {/* AI-citable answers, placed high so answer engines find them first */}
        <div className="section-tight bg-paper-sunken">
          <div className="container-prose">
            <h2 className="label-mono mb-8 text-accent">In short</h2>
            <div className="space-y-9">
              {article.answers.map((answer) => (
                <AnswerBlock
                  key={answer.question}
                  question={answer.question}
                  answer={answer.answer}
                />
              ))}
            </div>
          </div>
        </div>

        {preview && previewCards.length > 0 && (
          <div className="section-tight border-b border-line">
            <div className="container-wide">
              <h2 className="display text-[26px] text-ink sm:text-[30px]">{preview.heading}</h2>
              {preview.scope === "build-region" ? (
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-muted">
                  {previewMatches.length} confidential{" "}
                  {previewMatches.length === 1 ? "profile from this build region is" : "profiles from this build region are"}{" "}
                  published. Builder names are withheld on masked profiles; the yard, price and
                  location are disclosed privately to qualified buyers.
                </p>
              ) : (
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-muted">
                {previewMatches.length} confidential{" "}
                {previewMatches.length === 1 ? "profile is" : "profiles are"} currently published
                in this budget. Exact identity, price and location are shared privately with
                qualified buyers.
              </p>
              )}
              <div className="mt-8">
                <OpportunityGrid opportunities={previewCards} compact />
              </div>
              {previewMatches.length > previewCards.length && (
                <div className="mt-8">
                  <LocaleLink href={preview.href} className="btn-secondary">
                    {preview.label}
                  </LocaleLink>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="section-tight">
          <div className="container-prose prose-editorial">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 id={sectionId(section.heading)} className="scroll-mt-24">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.table && <DataTable table={section.table} />}
              </section>
            ))}
          </div>
        </div>

        {/* Contextual links into inventory and funnels */}
        <div className="section-tight border-y border-line bg-paper-sunken">
          <div className="container-prose">
            <h2 className="label-mono mb-5 text-accent">Put this to use</h2>
            <div className="flex flex-wrap gap-2.5">
              {article.inventoryLinks.map((link) => (
                <LocaleLink key={link.href} href={link.href} className="btn-secondary btn-sm">
                  {link.label}
                </LocaleLink>
              ))}
            </div>
          </div>
        </div>

        <div className="defer-render">
          <FAQSection faqs={article.faqs} />
        </div>

        {related.length > 0 && (
          <div className="section-tight defer-render border-t border-line">
            <div className="container-wide">
              <h2 className="label-mono mb-6 text-accent">Continue reading</h2>
              <div className="grid gap-px border border-line bg-line sm:grid-cols-3">
                {related.map((item) => (
                  <LocaleLink
                    key={item.slug}
                    href={`/private-market-intelligence/${item.slug}`}
                    className="bg-paper-raised p-7 transition-colors hover:bg-paper-sunken"
                  >
                    <h3 className="text-[17px] font-semibold leading-snug text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-relaxed text-ink-muted">
                      {item.standfirst}
                    </p>
                  </LocaleLink>
                ))}
              </div>
            </div>
          </div>
        )}
      </article>

      {article.sources && <SourcesNote sources={article.sources} />}

      <FinalCTA
        title={article.cta?.title}
        body={article.cta?.body}
        primaryLabel={article.cta?.primary?.label}
        primaryHref={article.cta?.primary?.href}
        secondaryLabel={article.cta?.secondary?.label}
        secondaryHref={article.cta?.secondary?.href}
      />
    </>
  );
}

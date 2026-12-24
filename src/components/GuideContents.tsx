import type { FAQ } from "@/components/FAQSection";
import type { ArticleSection } from "@/data/articles";

/** Stable anchor for a section heading. */
export function sectionId(heading: string): string {
  return heading
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export interface ContentsEntry {
  id: string;
  label: string;
}

/**
 * Built by the page, not inside the component: localised routes translate a
 * component's props before it renders, so ids derived in here would follow the
 * translated heading and stop matching the anchors.
 */
export function guideEntries(sections: ArticleSection[], faqs: FAQ[]): ContentsEntry[] {
  const entries = sections.map((section) => ({ id: sectionId(section.heading), label: section.heading }));
  if (faqs.length > 0) entries.push({ id: "faq-heading", label: "Frequently Asked Questions" });
  return entries;
}

/** Jump list for a guide. Every entry repeats a heading already on the page. */
export default function GuideContents({ heading, entries }: { heading: string; entries: ContentsEntry[] }) {
  return (
    <nav aria-labelledby="contents-heading" className="border border-line bg-paper-raised px-6 py-5">
      <p id="contents-heading" className="label-mono text-accent">
        {heading}
      </p>
      <ol className="mt-3 gap-x-8 sm:columns-2">
        {entries.map((entry, index) => (
          <li key={entry.id} className="break-inside-avoid">
            <a
              href={`#${entry.id}`}
              className="flex gap-3 py-2 text-[15px] leading-snug text-ink-muted transition-colors hover:text-accent"
            >
              <span aria-hidden="true" className="w-4 shrink-0 font-mono text-[12px] leading-[1.7] text-ink-faint">
                {index + 1}
              </span>
              <span>{entry.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

import { NauticalIcon, type NauticalIconName } from "@/components/NauticalArt";

/** Specification rows worth a place in the summary, most useful first. */
const GLANCE: [term: string, icon: NauticalIconName][] = [
  ["Length", "ruler"],
  ["Year", "calendar"],
  ["Refit", "wrench"],
  ["Guests", "guests"],
  ["Cabins", "cabin"],
  ["Crew", "wheel"],
  ["Cruising Area", "pin"],
  ["Build Region", "flag"],
  ["Opportunity Type", "compass"],
];

const MAX_ITEMS = 6;

/** Summary strip under a listing's hero, picked from the page's own specification table. */
export default function YachtGlance({ specs }: { specs: { term: string; value: string }[] }) {
  const items = GLANCE.flatMap(([term, icon]) => {
    const row = specs.find((spec) => spec.term === term);
    return row ? [{ ...row, icon }] : [];
  }).slice(0, MAX_ITEMS);

  return (
    <section aria-label="At a glance" className="border-b border-line bg-paper-raised">
      <dl className="container-wide grid grid-cols-2 gap-x-6 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
        {items.map((item) => (
          <div key={item.term} className="flex items-start gap-3 py-5 lg:py-6">
            <NauticalIcon name={item.icon} className="mt-0.5 h-6 w-6 shrink-0 text-accent" />
            <div className="min-w-0">
              <dt className="label-mono text-ink-faint">{item.term}</dt>
              <dd className="mt-2 text-[15px] font-medium leading-snug text-ink">{item.value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}

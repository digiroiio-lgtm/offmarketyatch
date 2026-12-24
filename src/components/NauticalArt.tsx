import Image, { type StaticImageData } from "next/image";

import { NAUTICAL_CHARTS, type ChartRegion } from "@/data/nautical-charts";

/**
 * Decorative maritime art. Everything here is hidden from assistive technology.
 * The line art inherits the theme through colour tokens and adds no requests.
 * Photographs never show an identifiable yacht: a visitor could take it for one
 * we represent. Sources and licences: src/assets/photos/CREDITS.md.
 */

/** Hero illustration: a real coastline when `region` is given, otherwise a compass rose. */
export function HeroArt({ region }: { region?: ChartRegion }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none lg:absolute lg:inset-y-0 lg:right-0 lg:w-[52%] ${
        region ? "hero-art-fade relative h-52 lg:h-full" : "absolute -bottom-14 -right-24 w-60 opacity-50 lg:bottom-0 lg:right-0 lg:opacity-100"
      }`}
    >
      {region ? <Chart region={region} /> : <CompassRose />}
    </div>
  );
}

/** Hero photograph that dissolves into the panel, in the same slot as `HeroArt`. */
export function HeroPhoto({ src, position = "object-center" }: { src: StaticImageData; position?: string }) {
  return (
    <div
      aria-hidden="true"
      className="hero-art-fade pointer-events-none relative h-56 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-1/2"
    >
      <Image
        src={src}
        alt=""
        fill
        loading="eager"
        placeholder="blur"
        sizes="(min-width: 1024px) 50vw, 100vw"
        className={`object-cover dark:opacity-75 ${position}`}
      />
    </div>
  );
}

function Chart({ region }: { region: ChartRegion }) {
  const chart = NAUTICAL_CHARTS[region];
  const landId = `chart-land-${region}`;
  return (
    <svg viewBox="0 0 640 440" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <path id={landId} d={chart.land} />
      </defs>
      <g stroke="var(--ink-inverse)" strokeOpacity="0.12" strokeWidth="0.7">
        {chart.lons.map(([x]) => (
          <line key={x} x1={x} y1="0" x2={x} y2="440" />
        ))}
        {chart.lats.map(([y]) => (
          <line key={y} x1="0" y1={y} x2="640" y2={y} />
        ))}
      </g>
      {/* Depth bands: widening strokes behind the land, as on a paper chart. */}
      <g fill="none" stroke="var(--visual-sea)" strokeLinejoin="round">
        {[52, 32, 15].map((width) => (
          <use key={width} href={`#${landId}`} strokeWidth={width} strokeOpacity="0.22" />
        ))}
      </g>
      <use href={`#${landId}`} fill="var(--chart-land)" stroke="var(--ink-inverse)" strokeOpacity="0.45" strokeWidth="0.9" />
      <g fontFamily="var(--font-mono)" fontSize="9" fill="var(--ink-inverse-muted)">
        {chart.lons.map(([x, label]) => (
          <text key={x} x={x + 4} y="432">
            {label}
          </text>
        ))}
      </g>
      <g fontFamily="var(--font-mono)" fontSize="11" fill="var(--ink-inverse)">
        {chart.ports.map(([name, x, y, side]) => (
          <g key={name}>
            <circle cx={x} cy={y} r="7" fill="none" stroke="var(--accent-on-deal)" strokeWidth="0.8" />
            <circle cx={x} cy={y} r="2.6" fill="var(--accent-on-deal)" />
            <text x={side === "left" ? x - 13 : x + 13} y={y + 4} textAnchor={side === "left" ? "end" : "start"}>
              {name}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

function CompassRose() {
  const ray = (angle: number, length: number, width: number) => (
    <g key={angle} transform={`rotate(${angle} 200 200)`}>
      <path d={`M200 ${200 - length} L${200 + width} ${200 - width} L200 200 Z`} fill="var(--ink-inverse)" fillOpacity="0.28" />
      <path d={`M200 ${200 - length} L${200 - width} ${200 - width} L200 200 Z`} fill="none" />
    </g>
  );
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full lg:absolute lg:right-0 lg:h-[118%] lg:-translate-y-[8%] lg:w-auto">
      <g fill="none" stroke="var(--ink-inverse)" strokeOpacity="0.3" strokeWidth="0.8">
        <circle cx="200" cy="200" r="186" />
        <circle cx="200" cy="200" r="172" />
        <circle cx="200" cy="200" r="112" strokeOpacity="0.18" />
        {Array.from({ length: 72 }, (_, i) => (
          <line
            key={i}
            x1="200"
            y1={i % 6 === 0 ? 22 : 28}
            x2="200"
            y2={i % 6 === 0 ? 40 : 34}
            transform={`rotate(${i * 5} 200 200)`}
          />
        ))}
        {[45, 135, 225, 315].map((angle) => ray(angle, 104, 13))}
        {[0, 90, 180, 270].map((angle) => ray(angle, 152, 18))}
      </g>
      <circle cx="200" cy="200" r="4" fill="var(--accent-on-deal)" />
      <path d="M200 40 l-5 12 h10 z" fill="var(--accent-on-deal)" />
    </svg>
  );
}

/** Soft swell along the bottom edge of a hero; `className` sets the colour below it. */
export function WaveEdge({ className = "text-paper" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 bottom-[-1px] h-5 w-full sm:h-8 ${className}`}
    >
      <path d="M0 22 C120 4 240 4 360 18 S600 36 720 20 960 4 1080 18 1320 36 1440 18 V40 H0 Z" fill="currentColor" />
    </svg>
  );
}

const ICONS = {
  compass: "M12 3a9 9 0 100 18 9 9 0 000-18z M15.5 8.5l-2 5-5 2 2-5z",
  flag: "M5 21V3.5 M5 4.5h12.5l-3 4 3 4H5",
  chart: "M9 4L3.5 6v14L9 18l6 2 5.5-2V4L15 6z M9 4v14 M15 6v14",
  anchor: "M12 7.5a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z M12 7.5V21 M8.5 11h7 M4 13.5C4.3 18 7.5 21 12 21s7.7-3 8-7.5 M4 13.5l-1.5 2 M4 13.5l2.2 1.4 M20 13.5l1.5 2 M20 13.5l-2.2 1.4",
  ruler: "M3 9h18v6H3z M7 9v2.5 M11 9v3.5 M15 9v2.5 M19 9v2.5",
  calendar: "M4 6h16v14H4z M4 10h16 M8 3.5V7 M16 3.5V7",
  wrench: "M14.5 6.5a4 4 0 015-1l-2.7 2.7 1 2 2 .4a4 4 0 01-5.3 3L8 20.5 4.5 17l6.8-6.5a4 4 0 013.2-4z",
  guests: "M9 11a3 3 0 100-6 3 3 0 000 6z M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5 M16 5.5a3 3 0 010 5.5 M17 14.3c2.1.6 3.5 2.3 3.5 4.7",
  cabin: "M3 19V6 M3 16h18v3 M21 16v-2.5a3 3 0 00-3-3h-7V16 M7 13a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5z",
  wheel: "M12 5a7 7 0 100 14 7 7 0 000-14z M12 10a2 2 0 100 4 2 2 0 000-4z M12 2.5V10 M12 14v7.5 M2.5 12H10 M14 12h7.5 M5.3 5.3l5.3 5.3 M13.4 13.4l5.3 5.3 M18.7 5.3l-5.3 5.3 M10.6 13.4l-5.3 5.3",
  pin: "M12 21c4-4.5 6.5-7.7 6.5-11a6.5 6.5 0 10-13 0c0 3.3 2.5 6.5 6.5 11z M12 12.3a2.3 2.3 0 100-4.6 2.3 2.3 0 000 4.6z",
} as const;

export type NauticalIconName = keyof typeof ICONS;

export function NauticalIcon({ name, className = "h-7 w-7 text-accent" }: { name: NauticalIconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

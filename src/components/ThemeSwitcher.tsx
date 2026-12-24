"use client";

import { useEffect, useSyncExternalStore } from "react";

import { useLocale } from "@/components/LocaleProvider";
import { t } from "@/lib/i18n";

/** "system" follows the device's own dark-mode setting. Light is the default. */
type ThemePreference = "light" | "dark" | "system";

const STORAGE_KEY = "theme";
const CHANGE_EVENT = "omy-theme-change";
const DARK_QUERY = "(prefers-color-scheme: dark)";

/** Holds the choice for this page view when storage is blocked. */
let memoryPreference: ThemePreference = "light";

function readPreference(): ThemePreference {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "dark" || stored === "system" ? stored : "light";
  } catch {
    return memoryPreference;
  }
}

function applyPreference() {
  const preference = readPreference();
  const dark =
    preference === "dark" || (preference === "system" && window.matchMedia(DARK_QUERY).matches);
  document.documentElement.classList.toggle("dark", dark);
}

function choose(preference: ThemePreference) {
  memoryPreference = preference;
  try {
    localStorage.setItem(STORAGE_KEY, preference);
  } catch {
    /* storage blocked — memoryPreference still applies for this page view */
  }
  applyPreference();
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/**
 * Keeps <html> in step with the preference. The root layout's inline script
 * applies it before paint, but the class can be lost during hydration, so it is
 * applied again here, and whenever the device setting or another tab changes it.
 */
export function useThemeSync() {
  useEffect(() => {
    applyPreference();
    const media = window.matchMedia(DARK_QUERY);
    media.addEventListener("change", applyPreference);
    window.addEventListener("storage", applyPreference);
    return () => {
      media.removeEventListener("change", applyPreference);
      window.removeEventListener("storage", applyPreference);
    };
  }, []);
}

const OPTIONS: { value: ThemePreference; label: string; icon: React.ReactNode }[] = [
  {
    value: "light",
    label: "Light",
    icon: (
      <>
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.5 1.5M17.6 17.6l1.5 1.5M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5" />
      </>
    ),
  },
  { value: "dark", label: "Dark", icon: <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" /> },
  {
    value: "system",
    label: "Device setting",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="1.5" />
        <path d="M8 20h8M12 16v4" />
      </>
    ),
  },
];

export default function ThemeSwitcher({ showLabels = false }: { showLabels?: boolean }) {
  const locale = useLocale();
  const preference = useSyncExternalStore(subscribe, readPreference, () => "light" as const);

  return (
    <div
      role="group"
      aria-label={t(locale, "Theme")}
      className={`rounded-[2px] border border-ink-inverse/20 ${showLabels ? "grid grid-cols-3" : "flex shrink-0"}`}
    >
      {OPTIONS.map((option) => {
        const active = preference === option.value;
        const label = t(locale, option.label);
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            aria-label={label}
            title={label}
            onClick={() => choose(option.value)}
            className={`flex items-center justify-center gap-1.5 transition-colors ${
              showLabels ? "min-h-11 whitespace-nowrap px-1 py-2 text-[13px]" : "h-[30px] w-[30px]"
            } ${active ? "bg-ink-inverse/10 text-ink-inverse" : "text-ink-inverse-muted hover:text-ink-inverse"}`}
          >
            <svg
              className="h-3.5 w-3.5 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {option.icon}
            </svg>
            {showLabels && <span>{label}</span>}
          </button>
        );
      })}
    </div>
  );
}

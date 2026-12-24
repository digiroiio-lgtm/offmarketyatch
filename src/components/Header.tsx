"use client";

import LocaleLink from "@/components/LocaleLink";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeSwitcher, { useThemeSync } from "@/components/ThemeSwitcher";
import { useLocale } from "@/components/LocaleProvider";
import { t } from "@/lib/i18n";
import { useEffect, useId, useRef, useState } from "react";

import { track } from "@/lib/analytics";
import { PRIMARY_NAV } from "@/lib/site";

export default function Header() {
  const locale = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const mobileNavId = useId();

  useThemeSync();

  // Close the desktop dropdown on outside click or Escape.
  useEffect(() => {
    if (!openGroup) return;
    function onPointerDown(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenGroup(null);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenGroup(null);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openGroup]);

  return (
    <header className="sticky top-0 z-50 border-b border-deal-room-line bg-chrome">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-[2px] focus:bg-accent focus:px-4 focus:py-2 focus:text-[12px] focus:font-semibold focus:uppercase focus:tracking-widest focus:text-white"
      >
        {t(locale, "Skip to content")}
      </a>

      <div
        ref={navRef}
        className="mx-auto flex h-[68px] max-w-[1480px] items-center gap-6 px-5 sm:px-8"
      >
        <LocaleLink
          href="/"
          className="flex shrink-0 flex-col justify-center leading-none"
          aria-label="OffMarketYacht — home"
        >
          <span className="text-[15px] font-semibold tracking-[0.14em] text-ink-inverse sm:text-[16px]">
            OFF<span className="text-accent">MARKET</span>YACHT
          </span>
          <span className="label-mono mt-[5px] text-ink-inverse-muted">
            {t(locale, "The Private Side of the Yacht Market")}
          </span>
        </LocaleLink>

        <nav
          className="hidden h-full flex-1 items-center justify-center gap-7 xl:flex"
          aria-label={t(locale, "Primary navigation")}
        >
          {PRIMARY_NAV.map((group) =>
            group.children ? (
              <div key={t(locale, group.label)} className="relative flex h-full items-center">
                <button
                  type="button"
                  onClick={() => setOpenGroup((p) => (p === group.label ? null : group.label))}
                  aria-expanded={openGroup === group.label}
                  className="flex items-center gap-1.5 text-[13px] text-ink-inverse-muted transition-colors hover:text-ink-inverse"
                >
                  {t(locale, group.label)}
                  <svg
                    className={`h-2.5 w-2.5 transition-transform duration-200 ${
                      openGroup === group.label ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openGroup === group.label && (
                  <div className="absolute left-1/2 top-full w-60 -translate-x-1/2 border border-deal-room-line bg-deal-room-raised py-1.5 shadow-2xl">
                    {group.children.map((child) => (
                      <LocaleLink
                        key={child.href}
                        href={child.href}
                        onClick={() => setOpenGroup(null)}
                        className="block px-4 py-2.5 text-[13px] text-ink-inverse-muted transition-colors hover:bg-ink-inverse/5 hover:text-ink-inverse"
                      >
                        {t(locale, child.label)}
                      </LocaleLink>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <LocaleLink
                key={group.href}
                href={group.href!}
                className="text-[13px] text-ink-inverse-muted transition-colors hover:text-ink-inverse"
              >
                {t(locale, group.label)}
              </LocaleLink>
            )
          )}
        </nav>

        <div className="ml-auto hidden shrink-0 items-center gap-3 xl:flex">
          <ThemeSwitcher />
          <LanguageSwitcher />
          <LocaleLink
            href="/request-private-access"
            onClick={() => track("request_access_click", { form: "header" })}
            className="inline-flex h-9 items-center rounded-[2px] bg-accent px-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-ink transition-colors hover:bg-accent-hover"
          >
            {t(locale, "Private Access")}
          </LocaleLink>
        </div>

        <button
          type="button"
          className="ml-auto flex flex-col gap-[5px] p-2 xl:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={t(locale, "Toggle navigation menu")}
          aria-expanded={mobileOpen}
          aria-controls={mobileNavId}
        >
          <span
            className={`block h-px w-6 bg-ink-inverse transition-transform duration-200 ${
              mobileOpen ? "translate-y-[6px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-ink-inverse transition-opacity duration-200 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-ink-inverse transition-transform duration-200 ${
              mobileOpen ? "-translate-y-[6px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {mobileOpen && (
        <nav
          id={mobileNavId}
          className="max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-deal-room-line bg-chrome px-5 pb-8 pt-4 xl:hidden"
          aria-label={t(locale, "Mobile navigation")}
        >
          {PRIMARY_NAV.map((group) =>
            group.children ? (
              <div key={t(locale, group.label)} className="border-b border-deal-room-line py-4">
                <span className="label-mono block text-accent">{t(locale, group.label)}</span>
                <div className="mt-3 grid grid-cols-2 gap-x-4">
                  {group.children.map((child) => (
                    <LocaleLink
                      key={child.href}
                      href={child.href}
                      onClick={() => setMobileOpen(false)}
                      className="py-2 text-[14px] text-ink-inverse-muted transition-colors hover:text-ink-inverse"
                    >
                      {t(locale, child.label)}
                    </LocaleLink>
                  ))}
                </div>
              </div>
            ) : (
              <LocaleLink
                key={group.href}
                href={group.href!}
                onClick={() => setMobileOpen(false)}
                className="block border-b border-deal-room-line py-4 text-[15px] text-ink-inverse"
              >
                {t(locale, group.label)}
              </LocaleLink>
            )
          )}

          <div className="mt-6">
            <p className="mb-2 text-[13px] text-ink-inverse-muted">{t(locale, "Theme")}</p>
            <ThemeSwitcher showLabels />
          </div>
          <div className="mt-5 flex items-center justify-between">
            <span className="text-[13px] text-ink-inverse-muted">{t(locale, "Language")}</span>
            <LanguageSwitcher />
          </div>

          <LocaleLink
            href="/request-private-access"
            onClick={() => {
              track("request_access_click", { form: "mobile_nav" });
              setMobileOpen(false);
            }}
            className="mt-5 flex w-full items-center justify-center rounded-[2px] bg-accent px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-accent-ink"
          >
            {t(locale, "Request Private Access")}
          </LocaleLink>
        </nav>
      )}
    </header>
  );
}

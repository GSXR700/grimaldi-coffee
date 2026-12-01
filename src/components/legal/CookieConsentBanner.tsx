"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "@/components/providers/AppProviders";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";

export function CookieConsentBanner() {
  const {
    dict,
    hydrated,
    consent,
    saveConsent,
    isCookiePrefsOpen,
    openCookiePrefs,
    closeCookiePrefs,
  } = useApp();

  const [statsEnabled, setStatsEnabled] = useState(consent.statistics);
  const [mktEnabled, setMktEnabled] = useState(consent.marketing);

  useEffect(() => {
    setStatsEnabled(consent.statistics);
    setMktEnabled(consent.marketing);
  }, [consent.statistics, consent.marketing, isCookiePrefsOpen]);

  const showBanner = hydrated && !consent.decided && !isCookiePrefsOpen;

  return (
    <>
      {/* Floating GDPR Banner */}
      <AnimatePresence>
        {showBanner && (
          <motion.aside
            role="region"
            aria-label={dict.cookie.title}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="fixed bottom-24 left-3 right-3 z-50 mx-auto max-w-2xl rounded-[24px] border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-elevated)] p-5 text-[var(--cg-on-surface)] shadow-[var(--cg-shadow-elevated)] md:bottom-6"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--cg-primary-container)] text-[var(--cg-on-primary-container)]">
                <AnimatedIcon name="cookie" size={20} />
              </div>
              <div className="flex-1 space-y-2">
                <h2 className="text-base font-medium">{dict.cookie.title}</h2>
                <p className="text-xs leading-relaxed text-[var(--cg-on-surface-muted)] sm:text-sm">
                  {dict.cookie.description}{" "}
                  <Link
                    href="/privacy-policy"
                    className="underline underline-offset-2 hover:text-[var(--cg-primary)]"
                  >
                    {dict.cookie.privacyLink}
                  </Link>{" "}
                  ·{" "}
                  <Link
                    href="/cookie-policy"
                    className="underline underline-offset-2 hover:text-[var(--cg-primary)]"
                  >
                    {dict.cookie.cookieLink}
                  </Link>
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      saveConsent({ statistics: true, marketing: true })
                    }
                    className="rounded-full bg-[var(--cg-primary)] px-4 py-2 text-xs font-medium text-[var(--cg-on-primary)] transition-colors hover:bg-[var(--cg-primary-hover)] sm:text-sm"
                  >
                    {dict.cookie.acceptAll}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      saveConsent({ statistics: false, marketing: false })
                    }
                    className="rounded-full border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-low)] px-4 py-2 text-xs font-medium text-[var(--cg-on-surface)] transition-colors hover:bg-[var(--cg-surface-container)] sm:text-sm"
                  >
                    {dict.cookie.rejectOptional}
                  </button>
                  <button
                    type="button"
                    onClick={openCookiePrefs}
                    className="rounded-full px-3 py-2 text-xs font-medium text-[var(--cg-on-surface-muted)] underline underline-offset-4 hover:text-[var(--cg-on-surface)] sm:text-sm"
                  >
                    {dict.cookie.customize}
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Granular Preferences Bottom Sheet / Dialog */}
      <AnimatePresence>
        {isCookiePrefsOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={dict.cookie.title}
            className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCookiePrefs}
              className="fixed inset-0 bg-black/55 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 36 }}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              className="relative z-10 w-full rounded-t-[28px] border border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] p-6 text-[var(--cg-on-surface)] shadow-[var(--cg-shadow-elevated)] safe-bottom sm:max-w-lg sm:rounded-[28px]"
            >
              <div className="flex items-center justify-between pb-4">
                <div className="flex items-center gap-2.5">
                  <AnimatedIcon
                    name="shield"
                    size={20}
                    className="text-[var(--cg-primary)]"
                  />
                  <h2 className="font-serif-editorial text-xl">
                    {dict.cookie.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeCookiePrefs}
                  aria-label={dict.booking.close}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--cg-surface-low)] hover:bg-[var(--cg-surface-container)]"
                >
                  <AnimatedIcon name="close" size={18} />
                </button>
              </div>

              <div className="space-y-3">
                {/* Functional */}
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] p-4">
                  <div>
                    <p className="text-sm font-medium">
                      {dict.cookie.functionalTitle}
                    </p>
                    <p className="text-xs text-[var(--cg-on-surface-muted)]">
                      {dict.cookie.functionalDesc}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[var(--cg-secondary-container)] px-3 py-1 text-[11px] font-medium text-[var(--cg-on-secondary-container)]">
                    {dict.cookie.alwaysActive}
                  </span>
                </div>

                {/* Statistics GA4 */}
                <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] p-4">
                  <div>
                    <p className="text-sm font-medium">
                      {dict.cookie.statisticsTitle}
                    </p>
                    <p className="text-xs text-[var(--cg-on-surface-muted)]">
                      {dict.cookie.statisticsDesc}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={statsEnabled}
                    onChange={(e) => setStatsEnabled(e.target.checked)}
                    className="h-5 w-5 accent-[var(--cg-primary)]"
                  />
                </label>

                {/* Marketing */}
                <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] p-4">
                  <div>
                    <p className="text-sm font-medium">
                      {dict.cookie.marketingTitle}
                    </p>
                    <p className="text-xs text-[var(--cg-on-surface-muted)]">
                      {dict.cookie.marketingDesc}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={mktEnabled}
                    onChange={(e) => setMktEnabled(e.target.checked)}
                    className="h-5 w-5 accent-[var(--cg-primary)]"
                  />
                </label>
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() =>
                    saveConsent({ statistics: false, marketing: false })
                  }
                  className="rounded-full border border-[var(--cg-outline-strong)] px-4 py-2.5 text-sm font-medium hover:bg-[var(--cg-surface-low)]"
                >
                  {dict.cookie.rejectOptional}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    saveConsent({
                      statistics: statsEnabled,
                      marketing: mktEnabled,
                    })
                  }
                  className="rounded-full bg-[var(--cg-primary)] px-5 py-2.5 text-sm font-medium text-[var(--cg-on-primary)] hover:bg-[var(--cg-primary-hover)]"
                >
                  {dict.cookie.savePreferences}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LOCALES_META, type LocaleCode } from "@/i18n";
import { useApp } from "@/components/providers/AppProviders";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";
import { cn } from "@/lib/cn";

export function LanguageSelectorModal() {
  const {
    locale,
    setLocale,
    dict,
    isLanguageModalOpen,
    closeLanguageModal,
  } = useApp();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LOCALES_META;
    return LOCALES_META.filter(
      (item) =>
        item.nativeName.toLowerCase().includes(q) ||
        item.englishName.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSelect = (code: LocaleCode) => {
    setLocale(code);
    setQuery("");
    closeLanguageModal();
  };

  return (
    <AnimatePresence>
      {isLanguageModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={dict.languageModal.title}
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLanguageModal}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 36, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            className="relative z-10 flex max-h-[85dvh] w-full flex-col overflow-hidden rounded-t-[28px] border border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] text-[var(--cg-on-surface)] shadow-[var(--cg-shadow-elevated)] sm:max-w-lg sm:rounded-[28px]"
          >
            {/* Mobile Drag Indicator */}
            <div className="flex justify-center pt-3 sm:hidden">
              <span className="h-1 w-10 rounded-full bg-[var(--cg-outline-strong)]" />
            </div>

            <div className="flex items-center justify-between border-b border-[var(--cg-outline)] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <AnimatedIcon
                  name="globe"
                  size={20}
                  className="text-[var(--cg-primary)]"
                />
                <h2 className="font-serif-editorial text-xl">
                  {dict.languageModal.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeLanguageModal}
                aria-label={dict.booking.close}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--cg-surface-low)] text-[var(--cg-on-surface)] transition-colors hover:bg-[var(--cg-surface-container)]"
              >
                <AnimatedIcon name="close" size={18} />
              </button>
            </div>

            {/* Search Input */}
            <div className="px-6 pb-3 pt-4">
              <div className="flex items-center gap-2.5 rounded-2xl border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] px-3.5 py-2.5 focus-within:border-[var(--cg-primary)]">
                <AnimatedIcon
                  name="search"
                  size={18}
                  className="text-[var(--cg-on-surface-muted)]"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={dict.languageModal.searchPlaceholder}
                  className="w-full bg-transparent text-sm text-[var(--cg-on-surface)] placeholder:text-[var(--cg-on-surface-muted)] focus:outline-none"
                />
              </div>
            </div>

            {/* 24 European Locales Grid */}
            <div className="overflow-y-auto px-6 pb-6 pt-1 safe-bottom">
              {filtered.length === 0 ? (
                <p className="py-10 text-center text-sm text-[var(--cg-on-surface-muted)]">
                  {dict.languageModal.noResults}
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  {filtered.map((item) => {
                    const isSelected = item.code === locale;
                    return (
                      <motion.button
                        key={item.code}
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleSelect(item.code)}
                        className={cn(
                          "flex items-center justify-between rounded-2xl border px-3.5 py-3 text-left transition-colors",
                          isSelected
                            ? "border-[var(--cg-primary)] bg-[var(--cg-primary-container)] text-[var(--cg-on-primary-container)]"
                            : "border-[var(--cg-outline)] bg-[var(--cg-surface-low)] text-[var(--cg-on-surface)] hover:bg-[var(--cg-surface-container)]"
                        )}
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">
                            {item.nativeName}
                          </p>
                          <p className="truncate text-[11px] opacity-75">
                            {item.englishName}
                          </p>
                        </div>
                        <span className="ml-2 shrink-0 rounded-full border border-current/20 px-2 py-0.5 text-[10px] font-medium uppercase">
                          {item.code}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

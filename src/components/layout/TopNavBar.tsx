"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BRAND } from "@/data/brand";
import { useApp } from "@/components/providers/AppProviders";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";

export function TopNavBar() {
  const {
    atmosphere,
    toggleAtmosphere,
    locale,
    dict,
    extra,
    openLanguageModal,
    openBooking,
  } = useApp();

  const isEvening = atmosphere === "evening";

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="glass-surface mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full px-4 shadow-[var(--cg-shadow-soft)] sm:px-6">
        {/* Brand Logo (Daylight horizontal black vs Evening white) */}
        <Link
          href="/#home"
          className="flex items-center gap-3 rounded-full py-1 pr-2 transition-opacity hover:opacity-90"
          aria-label={BRAND.name}
        >
          {isEvening ? (
            <div className="flex items-center gap-2.5">
              <Image
                src={BRAND.assets.faviconEmblem}
                alt={BRAND.name}
                width={32}
                height={32}
                className="h-8 w-8 rounded-full object-contain"
              />
              <span className="font-serif-editorial text-lg tracking-wide text-[var(--cg-on-surface)]">
                {BRAND.name}
              </span>
            </div>
          ) : (
            <Image
              src={BRAND.assets.logoHorizontalDark}
              alt={BRAND.name}
              width={190}
              height={36}
              style={{ width: "auto" }}
              className="h-8 w-auto object-contain sm:h-9"
            />
          )}
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          aria-label={extra.ariaMainNav}
          className="hidden items-center gap-1 lg:flex"
        >
          {[
            { href: "/#story", label: dict.nav.story },
            { href: "/#menu", label: dict.nav.menu },
            { href: "/#events", label: dict.nav.events },
            { href: "/#location", label: dict.nav.contact },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-[var(--cg-on-surface-muted)] transition-colors hover:bg-[var(--cg-surface-container)] hover:text-[var(--cg-on-surface)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Utility Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Daylight / Evening Switcher */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={toggleAtmosphere}
            aria-label={isEvening ? dict.nav.daylight : dict.nav.evening}
            title={isEvening ? dict.nav.daylight : dict.nav.evening}
            className="flex h-10 items-center gap-1.5 rounded-full border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] px-3 text-xs font-medium text-[var(--cg-on-surface)] transition-colors hover:bg-[var(--cg-surface-container)]"
          >
            <AnimatedIcon
              name={isEvening ? "sun" : "moon"}
              size={16}
              animation="spin"
            />
            <span className="hidden sm:inline">
              {isEvening ? dict.nav.daylight : dict.nav.evening}
            </span>
          </motion.button>

          {/* Pan-European Language Picker */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={openLanguageModal}
            aria-label={dict.nav.language}
            className="flex h-10 items-center gap-1.5 rounded-full border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] px-3 text-xs font-medium text-[var(--cg-on-surface)] uppercase transition-colors hover:bg-[var(--cg-surface-container)]"
          >
            <AnimatedIcon name="globe" size={16} animation="tilt" />
            <span>{locale}</span>
          </motion.button>

          {/* Primary Wine Reservation CTA (Tablet/Desktop) */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => openBooking()}
            className="hidden h-10 items-center gap-2 rounded-full bg-[var(--cg-primary)] px-5 text-sm font-medium text-[var(--cg-on-primary)] shadow-sm transition-colors hover:bg-[var(--cg-primary-hover)] md:inline-flex"
          >
            <AnimatedIcon name="calendar" size={16} />
            <span>{dict.nav.book}</span>
          </motion.button>
        </div>
      </div>
    </header>
  );
}

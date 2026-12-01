"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useApp } from "@/components/providers/AppProviders";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";

export function MobileBottomNav() {
  const { dict, extra, openBooking } = useApp();

  return (
    <nav
      aria-label={extra.ariaMobileNav}
      className="fixed inset-x-0 bottom-0 z-40 px-3 safe-bottom md:hidden"
    >
      <div className="glass-surface mx-auto grid max-w-md grid-cols-5 items-center rounded-[28px] px-1.5 py-2 shadow-[var(--cg-shadow-elevated)]">
        <Link
          href="/#home"
          className="flex flex-col items-center justify-center gap-1 rounded-2xl py-1.5 text-[11px] font-medium text-[var(--cg-on-surface-muted)] transition-colors hover:text-[var(--cg-on-surface)]"
        >
          <AnimatedIcon name="home" size={20} />
          <span className="truncate">{dict.nav.home}</span>
        </Link>

        <Link
          href="/#menu"
          className="flex flex-col items-center justify-center gap-1 rounded-2xl py-1.5 text-[11px] font-medium text-[var(--cg-on-surface-muted)] transition-colors hover:text-[var(--cg-on-surface)]"
        >
          <AnimatedIcon name="menuBook" size={20} />
          <span className="truncate">{dict.nav.menu}</span>
        </Link>

        {/* Elevated Wine Pill CTA */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => openBooking()}
          className="flex flex-col items-center justify-center gap-1 rounded-full bg-[var(--cg-primary)] px-2 py-2.5 text-[11px] font-medium text-[var(--cg-on-primary)] shadow-md"
        >
          <AnimatedIcon name="calendar" size={20} />
          <span className="truncate">{dict.nav.book}</span>
        </motion.button>

        <Link
          href="/#events"
          className="flex flex-col items-center justify-center gap-1 rounded-2xl py-1.5 text-[11px] font-medium text-[var(--cg-on-surface-muted)] transition-colors hover:text-[var(--cg-on-surface)]"
        >
          <AnimatedIcon name="sparkles" size={20} />
          <span className="truncate">{dict.nav.events}</span>
        </Link>

        <Link
          href="/#location"
          className="flex flex-col items-center justify-center gap-1 rounded-2xl py-1.5 text-[11px] font-medium text-[var(--cg-on-surface-muted)] transition-colors hover:text-[var(--cg-on-surface)]"
        >
          <AnimatedIcon name="location" size={20} />
          <span className="truncate">{dict.nav.contact}</span>
        </Link>
      </div>
    </nav>
  );
}

"use client";

import { motion } from "framer-motion";
import { BRAND } from "@/data/brand";

interface MiniLogoLoaderProps {
  label: string;
}

export function MiniLogoLoader({ label }: MiniLogoLoaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.2 }}
      className="flex min-h-[260px] flex-col items-center justify-center gap-4 py-10 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="relative flex h-20 w-20 items-center justify-center">
        <motion.span
          aria-hidden="true"
          animate={{ scale: [0.92, 1.38], opacity: [0.55, 0] }}
          transition={{
            duration: 1.25,
            repeat: Infinity,
            ease: "easeOut",
          }}
          className="absolute inset-0 rounded-full border-2 border-[var(--cg-primary)]"
        />
        <motion.span
          aria-hidden="true"
          animate={{ scale: [0.96, 1.22], opacity: [0.35, 0] }}
          transition={{
            duration: 1.25,
            delay: 0.35,
            repeat: Infinity,
            ease: "easeOut",
          }}
          className="absolute inset-1 rounded-full border border-[var(--cg-tertiary)]"
        />
        <motion.div
          animate={{ scale: [0.96, 1.04, 0.96] }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] shadow-[var(--cg-shadow-soft)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.assets.faviconEmblem}
            alt={BRAND.name}
            className="h-9 w-9 object-contain"
          />
        </motion.div>
      </div>
      <p className="text-xs font-medium tracking-wide text-[var(--cg-on-surface-muted)]">
        {label}
      </p>
    </motion.div>
  );
}

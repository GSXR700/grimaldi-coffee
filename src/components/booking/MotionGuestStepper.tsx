"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND } from "@/data/brand";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";
import { cn } from "@/lib/cn";

interface MotionGuestStepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
  guestsUnit: string;
  upToHint: string;
  largeGroupHint: string;
  decreaseLabel: string;
  increaseLabel: string;
}

export function MotionGuestStepper({
  value,
  min = 1,
  max = 12,
  onChange,
  guestsUnit,
  upToHint,
  largeGroupHint,
  decreaseLabel,
  increaseLabel,
}: MotionGuestStepperProps) {
  const [direction, setDirection] = useState<1 | -1>(1);
  const [bumpSide, setBumpSide] = useState<"min" | "max" | null>(null);

  const triggerBump = (side: "min" | "max") => {
    setBumpSide(side);
    window.setTimeout(() => setBumpSide(null), 320);
  };

  const handleDecrement = () => {
    if (value <= min) {
      triggerBump("min");
      return;
    }
    setDirection(-1);
    onChange(value - 1);
  };

  const handleIncrement = () => {
    if (value >= max) {
      triggerBump("max");
      return;
    }
    setDirection(1);
    onChange(value + 1);
  };

  return (
    <div className="rounded-3xl border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] p-5">
      <div className="flex items-center justify-between gap-4">
        <motion.button
          type="button"
          onClick={handleDecrement}
          aria-label={decreaseLabel}
          whileTap={{ scale: 0.9 }}
          animate={
            bumpSide === "min"
              ? { x: [0, -7, 5, -3, 0] }
              : { x: 0 }
          }
          transition={{ duration: 0.28, ease: "easeOut" }}
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-full border transition-colors",
            value <= min
              ? "border-[var(--cg-outline)] bg-[var(--cg-surface-container)]/50 text-[var(--cg-on-surface-muted)] opacity-55"
              : "border-[var(--cg-outline-strong)] bg-[var(--cg-surface-elevated)] text-[var(--cg-on-surface)] hover:border-[var(--cg-primary)] hover:text-[var(--cg-primary)]"
          )}
        >
          <AnimatedIcon name="minus" size={20} />
        </motion.button>

        {/* Rolling vertical digit with spring physics */}
        <motion.div
          animate={
            bumpSide === "min"
              ? { x: [0, -5, 3, 0] }
              : bumpSide === "max"
              ? { x: [0, 5, -3, 0] }
              : { x: 0 }
          }
          transition={{ duration: 0.26 }}
          className="flex flex-col items-center"
        >
          <div className="relative flex h-12 w-20 items-center justify-center overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              <motion.span
                key={value}
                custom={direction}
                initial={{
                  y: direction > 0 ? 22 : -22,
                  opacity: 0,
                  filter: "blur(4px)",
                }}
                animate={{
                  y: 0,
                  opacity: 1,
                  filter: "blur(0px)",
                }}
                exit={{
                  y: direction > 0 ? -22 : 22,
                  opacity: 0,
                  filter: "blur(4px)",
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 24,
                }}
                className="font-serif-editorial text-4xl font-medium text-[var(--cg-primary)] tabular-nums"
              >
                {value}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="text-xs font-medium text-[var(--cg-on-surface-muted)]">
            {guestsUnit} · {upToHint}
          </span>
        </motion.div>

        <motion.button
          type="button"
          onClick={handleIncrement}
          aria-label={increaseLabel}
          whileTap={{ scale: 0.9 }}
          animate={
            bumpSide === "max"
              ? { x: [0, 7, -5, 3, 0] }
              : { x: 0 }
          }
          transition={{ duration: 0.28, ease: "easeOut" }}
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-full border transition-colors",
            value >= max
              ? "border-[var(--cg-outline)] bg-[var(--cg-surface-container)]/50 text-[var(--cg-on-surface-muted)] opacity-55"
              : "border-[var(--cg-primary)] bg-[var(--cg-primary)] text-[var(--cg-on-primary)] hover:bg-[var(--cg-primary-hover)]"
          )}
        >
          <AnimatedIcon name="plus" size={20} />
        </motion.button>
      </div>

      <p className="mt-4 border-t border-[var(--cg-outline)] pt-3 text-center text-[11px] text-[var(--cg-on-surface-muted)]">
        {largeGroupHint}{" "}
        <a
          href={BRAND.contact.phoneHref}
          className="font-semibold text-[var(--cg-primary)] tabular-nums hover:underline"
        >
          {BRAND.contact.phoneDisplay}
        </a>
      </p>
    </div>
  );
}

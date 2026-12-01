"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";
import { cn } from "@/lib/cn";

interface MotionAvailabilityCalendarProps {
  selectedDate: string; // YYYY-MM-DD
  todayIso: string; // YYYY-MM-DD
  locale: string;
  onSelectDate: (dateIso: string) => void;
  prevMonthLabel: string;
  nextMonthLabel: string;
  availableLegend: string;
}

function toIsoDate(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

function parseIso(iso: string): { year: number; month: number; day: number } {
  const [y, m, d] = iso.split("-").map(Number);
  return {
    year: y || 2026,
    month: (m || 1) - 1,
    day: d || 1,
  };
}

export function MotionAvailabilityCalendar({
  selectedDate,
  todayIso,
  locale,
  onSelectDate,
  prevMonthLabel,
  nextMonthLabel,
  availableLegend,
}: MotionAvailabilityCalendarProps) {
  const initial = parseIso(selectedDate || todayIso);
  const todayParsed = parseIso(todayIso);

  const [viewYear, setViewYear] = useState(initial.year);
  const [viewMonth, setViewMonth] = useState(initial.month);
  const [monthDir, setMonthDir] = useState<1 | -1>(1);

  const monthKey = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}`;

  const monthTitle = useMemo(() => {
    try {
      const dt = new Date(Date.UTC(viewYear, viewMonth, 1));
      const formatted = new Intl.DateTimeFormat(locale, {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(dt);
      return formatted.charAt(0).toUpperCase() + formatted.slice(1);
    } catch {
      return monthKey;
    }
  }, [locale, monthKey, viewMonth, viewYear]);

  // Localized Mon..Sun weekday headers
  const weekdays = useMemo(() => {
    const out: string[] = [];
    // 2026-01-05 is a Monday
    for (let i = 0; i < 7; i++) {
      const dt = new Date(Date.UTC(2026, 0, 5 + i));
      try {
        const label = new Intl.DateTimeFormat(locale, {
          weekday: "short",
          timeZone: "UTC",
        }).format(dt);
        out.push(label.replace(/\.$/, "").slice(0, 3));
      } catch {
        out.push(["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"][i]);
      }
    }
    return out;
  }, [locale]);

  const cells = useMemo(() => {
    const firstDow = new Date(Date.UTC(viewYear, viewMonth, 1)).getUTCDay();
    // Monday = 0, Sunday = 6
    const leadingBlanks = (firstDow + 6) % 7;
    const daysInMonth = new Date(
      Date.UTC(viewYear, viewMonth + 1, 0)
    ).getUTCDate();

    const list: Array<{ iso: string; day: number } | null> = [];
    for (let i = 0; i < leadingBlanks; i++) list.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      list.push({ iso: toIsoDate(viewYear, viewMonth, d), day: d });
    }
    return list;
  }, [viewMonth, viewYear]);

  const canGoPrev =
    viewYear > todayParsed.year ||
    (viewYear === todayParsed.year && viewMonth > todayParsed.month);

  const handlePrevMonth = () => {
    if (!canGoPrev) return;
    setMonthDir(-1);
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    setMonthDir(1);
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div className="rounded-3xl border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] p-4 sm:p-5">
      {/* Rolling Month + Year Header */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handlePrevMonth}
          disabled={!canGoPrev}
          aria-label={prevMonthLabel}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] text-[var(--cg-on-surface)] transition-colors hover:bg-[var(--cg-surface-container)] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <AnimatedIcon name="arrowLeft" size={16} />
        </button>

        <div className="relative flex h-7 flex-1 items-center justify-center overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false} custom={monthDir}>
            <motion.p
              key={monthKey}
              custom={monthDir}
              initial={{ y: monthDir > 0 ? 16 : -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: monthDir > 0 ? -16 : 16, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="font-serif-editorial text-base font-medium text-[var(--cg-on-surface)] sm:text-lg"
            >
              {monthTitle}
            </motion.p>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={handleNextMonth}
          aria-label={nextMonthLabel}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] text-[var(--cg-on-surface)] transition-colors hover:bg-[var(--cg-surface-container)]"
        >
          <AnimatedIcon name="arrowRight" size={16} />
        </button>
      </div>

      {/* Localized Weekday Row */}
      <div className="mb-1.5 grid grid-cols-7 gap-1 text-center text-[11px] font-medium uppercase tracking-wide text-[var(--cg-on-surface-muted)]">
        {weekdays.map((wd, idx) => (
          <div key={`${wd}-${idx}`} className="py-1">
            {wd}
          </div>
        ))}
      </div>

      {/* Animated Month Grid */}
      <div className="overflow-hidden">
        <AnimatePresence mode="wait" initial={false} custom={monthDir}>
          <motion.div
            key={monthKey}
            custom={monthDir}
            initial={{ x: monthDir > 0 ? 32 : -32, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: monthDir > 0 ? -32 : 32, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="grid grid-cols-7 gap-1"
          >
            {cells.map((cell, idx) => {
              if (!cell) {
                return <div key={`blank-${idx}`} className="h-11" />;
              }
              const isPast = cell.iso < todayIso;
              const isSelected = cell.iso === selectedDate;
              const isToday = cell.iso === todayIso;

              return (
                <button
                  key={cell.iso}
                  type="button"
                  disabled={isPast}
                  onClick={() => onSelectDate(cell.iso)}
                  aria-pressed={isSelected}
                  className={cn(
                    "relative flex h-11 flex-col items-center justify-center rounded-2xl text-sm font-medium tabular-nums transition-colors",
                    isPast
                      ? "cursor-not-allowed text-[var(--cg-on-surface-muted)]/35"
                      : isSelected
                      ? "text-white"
                      : "text-[var(--cg-on-surface)] hover:bg-[var(--cg-surface-container)]"
                  )}
                >
                  {/* Signature Circular Reveal Dot in Wine #6E1E32 */}
                  <AnimatePresence>
                    {isSelected && (
                      <motion.span
                        layoutId="cg-cal-selected"
                        initial={{ clipPath: "circle(0% at 50% 50%)" }}
                        animate={{ clipPath: "circle(75% at 50% 50%)" }}
                        exit={{ clipPath: "circle(0% at 50% 50%)" }}
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 26,
                        }}
                        className="absolute inset-0.5 rounded-2xl bg-[#6E1E32] shadow-sm"
                      />
                    )}
                  </AnimatePresence>

                  <span
                    className={cn(
                      "relative z-10 leading-none",
                      isToday && !isSelected && "font-bold text-[var(--cg-primary)]"
                    )}
                  >
                    {cell.day}
                  </span>

                  {/* Green Availability Indicators (#34D17A) under available future dates */}
                  {!isPast && (
                    <span
                      aria-hidden="true"
                      className="relative z-10 mt-1 flex items-center gap-0.5"
                    >
                      <span
                        className={cn(
                          "h-1 w-2.5 rounded-full",
                          isSelected ? "bg-[#34D17A]" : "bg-[#34D17A]"
                        )}
                      />
                      <span
                        className={cn(
                          "h-1 w-1 rounded-full",
                          isSelected ? "bg-[#34D17A]/90" : "bg-[#34D17A]/80"
                        )}
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Availability Legend */}
      <div className="mt-3 flex items-center justify-center gap-2 border-t border-[var(--cg-outline)] pt-2.5 text-[11px] text-[var(--cg-on-surface-muted)]">
        <span className="h-2 w-2 rounded-full bg-[#34D17A]" />
        <span>{availableLegend}</span>
      </div>
    </div>
  );
}

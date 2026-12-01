"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Skeleton from "react-loading-skeleton";
import type { GrimaldiEvent } from "@/data/events-data";
import { formatLocalizedDate } from "@/i18n";
import { useApp } from "@/components/providers/AppProviders";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";
import { SmartImage } from "@/components/ui/SmartImage";
import { cn } from "@/lib/cn";

function EventPhoto({
  src,
  alt,
  isPast,
  className,
}: {
  src: string;
  alt: string;
  isPast?: boolean;
  className?: string;
}) {
  return (
    <SmartImage
      src={src}
      alt={alt}
      borderRadius={0}
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
      className={className}
      imageClassName={cn(
        "transition-transform duration-700 group-hover:scale-105",
        isPast && "grayscale-[35%]"
      )}
    />
  );
}

export function EventsSection() {
  const { dict, extra, locale, openBooking } = useApp();
  const [tab, setTab] = useState<"upcoming" | "archived">("upcoming");
  const [upcoming, setUpcoming] = useState<GrimaldiEvent[]>([]);
  const [archived, setArchived] = useState<GrimaldiEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<GrimaldiEvent | null>(
    null
  );

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`/api/events?locale=${encodeURIComponent(locale)}`)
      .then((res) => res.json())
      .then(
        (data: { upcoming?: GrimaldiEvent[]; archived?: GrimaldiEvent[] }) => {
          if (!active) return;
          setUpcoming(data.upcoming ?? []);
          setArchived(data.archived ?? []);
        }
      )
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [locale]);

  useEffect(() => {
    if (!selectedEvent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedEvent(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedEvent]);

  const visibleEvents = tab === "upcoming" ? upcoming : archived;

  return (
    <section id="events" className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] px-3.5 py-1 text-xs font-medium text-[var(--cg-primary)]">
            <AnimatedIcon name="sparkles" size={14} />
            <span>{dict.events.label}</span>
          </span>
          <h2 className="mt-4 font-serif-editorial text-3xl sm:text-4xl">
            {dict.events.title}
          </h2>
          <p className="mt-2.5 text-sm text-[var(--cg-on-surface-muted)] sm:text-base">
            {dict.events.subtitle}
          </p>
        </div>

        {/* Date-Aware Switcher */}
        <div className="inline-flex self-start rounded-full border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] p-1">
          <button
            type="button"
            onClick={() => setTab("upcoming")}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm",
              tab === "upcoming"
                ? "bg-[var(--cg-primary)] text-[var(--cg-on-primary)]"
                : "text-[var(--cg-on-surface-muted)] hover:text-[var(--cg-on-surface)]"
            )}
          >
            {dict.events.upcomingTab}
          </button>
          <button
            type="button"
            onClick={() => setTab("archived")}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm",
              tab === "archived"
                ? "bg-[var(--cg-primary)] text-[var(--cg-on-primary)]"
                : "text-[var(--cg-on-surface-muted)] hover:text-[var(--cg-on-surface)]"
            )}
          >
            {dict.events.archiveTab}
          </button>
        </div>
      </div>

      {/* Events Grid with react-loading-skeleton */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {loading
          ? Array.from({ length: 2 }).map((_, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-[24px] border border-[var(--cg-outline)] bg-[var(--cg-surface-low)]"
              >
                <Skeleton height={240} borderRadius={0} />
                <div className="space-y-3 p-6">
                  <Skeleton width="40%" height={16} />
                  <Skeleton width="75%" height={26} />
                  <Skeleton count={3} height={14} />
                </div>
              </div>
            ))
          : visibleEvents.map((ev) => {
              const isPast = tab === "archived";
              return (
                <motion.article
                  key={ev.id}
                  initial={false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  className={cn(
                    "group flex flex-col overflow-hidden rounded-[24px] border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] transition-shadow hover:shadow-[var(--cg-shadow-soft)]",
                    ev.featured &&
                      !isPast &&
                      "md:col-span-2 lg:grid lg:grid-cols-12"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(ev)}
                    aria-label={`${extra.bookingM05.viewEventDetails}: ${ev.title}`}
                    className={cn(
                      "relative block min-h-[240px] w-full overflow-hidden text-left",
                      ev.featured && !isPast && "lg:col-span-5 lg:min-h-[340px]"
                    )}
                  >
                    <EventPhoto
                      src={ev.image}
                      alt={ev.title}
                      isPast={isPast}
                      className="h-full min-h-[240px] w-full lg:min-h-[340px]"
                    />
                    <div className="absolute left-4 top-4 z-20 flex flex-wrap gap-2">
                      {ev.featured && !isPast && (
                        <span className="rounded-full bg-[#6E1E32] px-3 py-1 text-xs font-medium text-white shadow-sm">
                          {dict.events.featuredTag}
                        </span>
                      )}
                      {isPast && (
                        <span className="rounded-full bg-black/65 px-3 py-1 text-xs font-medium text-[#E4D8DC] backdrop-blur-md">
                          {dict.events.pastEdition}
                        </span>
                      )}
                    </div>
                  </button>

                  <div
                    className={cn(
                      "flex flex-1 flex-col justify-between p-6 sm:p-8",
                      ev.featured && !isPast && "lg:col-span-7"
                    )}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[var(--cg-on-surface-muted)] tabular-nums">
                        <span className="inline-flex items-center gap-1.5">
                          <AnimatedIcon name="calendar" size={14} />
                          {formatLocalizedDate(ev.dateIso, locale)}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <AnimatedIcon name="clock" size={14} />
                          {ev.timeRange}
                        </span>
                        {ev.pricePerGuestEur && (
                          <span className="rounded-full bg-[var(--cg-tertiary-container)] px-2.5 py-0.5 text-[var(--cg-on-tertiary-container)]">
                            €{ev.pricePerGuestEur} {dict.events.perGuest}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 font-serif-editorial text-2xl sm:text-3xl">
                        <button
                          type="button"
                          onClick={() => setSelectedEvent(ev)}
                          className="text-left transition-colors hover:text-[var(--cg-primary)]"
                        >
                          {ev.title}
                        </button>
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--cg-primary)]">
                        {ev.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--cg-on-surface-muted)]">
                        {ev.description}
                      </p>

                      {ev.host && (
                        <p className="mt-4 text-xs text-[var(--cg-on-surface-muted)]">
                          {dict.events.hostedBy}:{" "}
                          <span className="font-medium text-[var(--cg-on-surface)]">
                            {ev.host}
                          </span>
                        </p>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--cg-outline)] pt-5">
                      {!isPast ? (
                        <span className="text-xs font-medium text-[var(--cg-secondary)] tabular-nums">
                          {ev.spotsRemaining > 0
                            ? `${ev.spotsRemaining} ${dict.events.spotsLeft}`
                            : dict.events.soldOut}
                        </span>
                      ) : (
                        <span className="text-xs font-medium text-[var(--cg-on-surface-muted)]">
                          {dict.events.pastEdition}
                        </span>
                      )}

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedEvent(ev)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-elevated)] px-4 py-2 text-xs font-medium text-[var(--cg-on-surface)] transition-colors hover:bg-[var(--cg-surface-container)] sm:text-sm"
                        >
                          <AnimatedIcon name="info" size={15} />
                          <span>{extra.bookingM05.viewEventDetails}</span>
                        </button>
                        {!isPast && (
                          <button
                            type="button"
                            disabled={ev.spotsRemaining === 0}
                            onClick={() => openBooking(ev.zone)}
                            className="inline-flex items-center gap-2 rounded-full bg-[var(--cg-primary)] px-5 py-2 text-xs font-medium text-[var(--cg-on-primary)] transition-colors hover:bg-[var(--cg-primary-hover)] disabled:opacity-45 sm:text-sm"
                          >
                            <AnimatedIcon name="calendar" size={15} />
                            <span>{dict.events.bookEvent}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
      </div>

      {/* M3 Expressive Event Detail Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedEvent(null)}
              className="absolute inset-0 bg-black/65 backdrop-blur-sm"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="event-detail-title"
              initial={{ opacity: 0, y: 48, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              className="safe-bottom relative z-10 max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-t-[28px] border border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] shadow-[var(--cg-shadow-elevated)] sm:rounded-[28px]"
            >
              <div className="flex justify-center pt-3 pb-1 sm:hidden">
                <span className="h-1 w-10 rounded-full bg-[var(--cg-outline-strong)]" />
              </div>

              <div className="relative p-4 pb-0 sm:p-5 sm:pb-0">
                <EventPhoto
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  className="aspect-[16/10] w-full rounded-[20px]"
                />
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  aria-label={extra.menuVisuals.close}
                  className="glass-surface absolute top-7 right-7 z-20 flex h-10 w-10 items-center justify-center rounded-full text-[var(--cg-on-surface)] shadow-md transition-transform hover:scale-105 sm:top-8 sm:right-8"
                >
                  <AnimatedIcon name="close" size={18} />
                </button>
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-[var(--cg-on-surface-muted)] tabular-nums">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cg-surface-low)] px-3 py-1">
                    <AnimatedIcon name="calendar" size={13} />
                    {formatLocalizedDate(selectedEvent.dateIso, locale)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cg-surface-low)] px-3 py-1">
                    <AnimatedIcon name="clock" size={13} />
                    {selectedEvent.timeRange}
                  </span>
                  {selectedEvent.pricePerGuestEur && (
                    <span className="rounded-full bg-[var(--cg-tertiary-container)] px-3 py-1 text-[var(--cg-on-tertiary-container)]">
                      €{selectedEvent.pricePerGuestEur} {dict.events.perGuest}
                    </span>
                  )}
                </div>

                <div>
                  <h3
                    id="event-detail-title"
                    className="font-serif-editorial text-2xl sm:text-3xl"
                  >
                    {selectedEvent.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--cg-primary)]">
                    {selectedEvent.subtitle}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[var(--cg-on-surface-muted)] sm:text-base">
                  {selectedEvent.description}
                </p>

                {selectedEvent.host && (
                  <p className="text-xs text-[var(--cg-on-surface-muted)]">
                    {dict.events.hostedBy}:{" "}
                    <span className="font-medium text-[var(--cg-on-surface)]">
                      {selectedEvent.host}
                    </span>
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {selectedEvent.spotsRemaining > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        const z = selectedEvent.zone;
                        setSelectedEvent(null);
                        openBooking(z);
                      }}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--cg-primary)] px-6 py-3.5 text-sm font-medium text-[var(--cg-on-primary)] transition-colors hover:bg-[var(--cg-primary-hover)]"
                    >
                      <AnimatedIcon name="calendar" size={17} />
                      <span>{dict.events.bookEvent}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(null)}
                    className="inline-flex items-center justify-center rounded-full border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-low)] px-5 py-3.5 text-sm font-medium text-[var(--cg-on-surface)] hover:bg-[var(--cg-surface-container)]"
                  >
                    {extra.menuVisuals.close}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

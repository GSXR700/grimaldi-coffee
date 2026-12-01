"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Skeleton from "react-loading-skeleton";
import { BRAND, type DiningZoneId } from "@/data/brand";
import { formatLocalizedDate } from "@/i18n";
import { useApp } from "@/components/providers/AppProviders";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";
import { MiniLogoLoader } from "@/components/booking/MiniLogoLoader";
import { MotionGuestStepper } from "@/components/booking/MotionGuestStepper";
import { MotionAvailabilityCalendar } from "@/components/booking/MotionAvailabilityCalendar";
import { cn } from "@/lib/cn";

interface SlotItem {
  time: string;
  service: "lunch" | "dinner";
  available: boolean;
  remainingSeats: number;
}

interface ConfirmedBooking {
  code: string;
  date: string;
  time: string;
  zone: DiningZoneId;
  guests: number;
  guestName: string;
  icsUrl: string;
}

const DIAL_CODES = [
  { code: "+39", label: "IT +39" },
  { code: "+33", label: "FR +33" },
  { code: "+49", label: "DE +49" },
  { code: "+44", label: "UK +44" },
  { code: "+34", label: "ES +34" },
  { code: "+41", label: "CH +41" },
  { code: "+31", label: "NL +31" },
  { code: "+32", label: "BE +32" },
  { code: "+43", label: "AT +43" },
  { code: "+351", label: "PT +351" },
  { code: "+46", label: "SE +46" },
  { code: "+45", label: "DK +45" },
  { code: "+47", label: "NO +47" },
  { code: "+358", label: "FI +358" },
  { code: "+48", label: "PL +48" },
  { code: "+420", label: "CZ +420" },
  { code: "+30", label: "GR +30" },
  { code: "+1", label: "US +1" },
] as const;

function getTodayIso(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function ReservationModal() {
  const {
    dict,
    extra,
    locale,
    isBookingOpen,
    bookingPresetZone,
    closeBooking,
  } = useApp();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [stepTransitioning, setStepTransitioning] = useState(false);
  const [loaderText, setLoaderText] = useState<string>("");
  const transitionTimerRef = useRef<number | null>(null);

  const [zone, setZone] = useState<DiningZoneId>("sala");
  const [guests, setGuests] = useState<number>(2);
  const [date, setDate] = useState<string>("");
  const [todayIso, setTodayIso] = useState<string>("");
  const [slots, setSlots] = useState<SlotItem[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedService, setSelectedService] = useState<"lunch" | "dinner">(
    "dinner"
  );

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dialCode, setDialCode] = useState("+39");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    const today = getTodayIso();
    setTodayIso(today);
    setDate((prev) => prev || today);
  }, []);

  useEffect(() => {
    if (isBookingOpen && bookingPresetZone) {
      setZone(bookingPresetZone);
    }
  }, [isBookingOpen, bookingPresetZone]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const transitionToStep = useCallback(
    (nextStep: 1 | 2 | 3, message?: string) => {
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
      setLoaderText(message ?? extra.bookingM05.stepLoading);
      setStepTransitioning(true);
      transitionTimerRef.current = window.setTimeout(() => {
        setStep(nextStep);
        setStepTransitioning(false);
      }, 400);
    },
    [extra.bookingM05.stepLoading]
  );

  useEffect(() => {
    if (!isBookingOpen || step !== 2 || !date) return;
    let active = true;
    setLoadingSlots(true);
    setSelectedTime("");

    const params = new URLSearchParams({
      date,
      zone,
      service: "all",
      guests: String(guests),
    });

    fetch(`/api/reservations?${params.toString()}`)
      .then((res) => res.json())
      .then((data: { slots?: SlotItem[] }) => {
        if (!active) return;
        const list = data.slots ?? [];
        setSlots(list);
        const preferred =
          list.find((s) => s.service === "dinner" && s.available) ??
          list.find((s) => s.available);
        if (preferred) {
          setSelectedTime(preferred.time);
          setSelectedService(preferred.service);
        }
      })
      .catch(() => {
        if (active) setSlots([]);
      })
      .finally(() => {
        if (active) setLoadingSlots(false);
      });

    return () => {
      active = false;
    };
  }, [isBookingOpen, step, date, zone, guests]);

  const lunchSlots = useMemo(
    () => slots.filter((s) => s.service === "lunch"),
    [slots]
  );
  const dinnerSlots = useMemo(
    () => slots.filter((s) => s.service === "dinner"),
    [slots]
  );

  const resetWizard = () => {
    setConfirmed(null);
    setErrorMsg(null);
    setSelectedTime("");
    setStep(1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    setLoaderText(extra.bookingM05.stepLoading);
    setStepTransitioning(true);

    try {
      const [res] = await Promise.all([
        fetch("/api/reservations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            zone,
            service: selectedService,
            date,
            time: selectedTime,
            guests,
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            dialCode,
            phone: phone.trim(),
            email: email.trim(),
            notes: notes.trim(),
            locale,
          }),
        }),
        new Promise((resolve) => window.setTimeout(resolve, 420)),
      ]);

      const data = (await res.json()) as {
        reservation?: {
          code: string;
          date: string;
          time: string;
          zone: DiningZoneId;
          guests: number;
          guestName: string;
        };
        icsUrl?: string;
        error?: string;
      };

      if (!res.ok || !data.reservation || !data.icsUrl) {
        if (data.error === "SLOT_UNAVAILABLE") {
          setErrorMsg(extra.bookingErrors.slotUnavailable);
        } else if (data.error === "RATE_LIMITED") {
          setErrorMsg(extra.bookingErrors.rateLimited);
        } else if (data.error === "VALIDATION_ERROR") {
          setErrorMsg(extra.bookingErrors.validation);
        } else {
          setErrorMsg(dict.booking.errorGeneric);
        }
        return;
      }

      setConfirmed({
        ...data.reservation,
        icsUrl: data.icsUrl,
      });
    } catch {
      setErrorMsg(dict.booking.errorGeneric);
    } finally {
      setSubmitting(false);
      setStepTransitioning(false);
    }
  };

  const shiftsHeading = date
    ? extra.bookingM05.availableShiftsFor.replace(
        "{date}",
        formatLocalizedDate(date, locale)
      )
    : dict.booking.slotsLabel;

  return (
    <AnimatePresence>
      {isBookingOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={dict.booking.title}
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBooking}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 56, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            className="relative z-10 flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[28px] border border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] text-[var(--cg-on-surface)] shadow-[var(--cg-shadow-elevated)] sm:max-w-xl sm:rounded-[28px]"
          >
            {/* Mobile Drag Handle */}
            <div className="flex justify-center pt-3 sm:hidden">
              <span className="h-1 w-10 rounded-full bg-[var(--cg-outline-strong)]" />
            </div>

            {/* Header */}
            <div className="flex items-start justify-between border-b border-[var(--cg-outline)] px-6 py-4">
              <div>
                <h2 className="font-serif-editorial text-2xl">
                  {confirmed ? dict.booking.confirmedTitle : dict.booking.title}
                </h2>
                <p className="mt-0.5 text-xs text-[var(--cg-on-surface-muted)]">
                  {confirmed
                    ? dict.booking.confirmedSubtitle
                    : dict.booking.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={closeBooking}
                aria-label={dict.booking.close}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--cg-surface-low)] hover:bg-[var(--cg-surface-container)]"
              >
                <AnimatedIcon name="close" size={18} />
              </button>
            </div>

            {/* Step Progress Indicator */}
            {!confirmed && (
              <div className="grid grid-cols-3 gap-2 border-b border-[var(--cg-outline)] bg-[var(--cg-surface-low)] px-6 py-3">
                {[
                  { id: 1, label: dict.booking.step1Title },
                  { id: 2, label: dict.booking.step2Title },
                  { id: 3, label: dict.booking.step3Title },
                ].map((s) => (
                  <div key={s.id} className="space-y-1.5">
                    <div
                      className={cn(
                        "h-1.5 rounded-full transition-colors duration-300",
                        step >= s.id
                          ? "bg-[var(--cg-primary)]"
                          : "bg-[var(--cg-outline-strong)]"
                      )}
                    />
                    <p
                      className={cn(
                        "truncate text-[11px] font-medium",
                        step === s.id
                          ? "text-[var(--cg-on-surface)]"
                          : "text-[var(--cg-on-surface-muted)]"
                      )}
                    >
                      {s.id}. {s.label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Body */}
            <div className="safe-bottom overflow-y-auto px-6 py-5">
              <AnimatePresence mode="wait">
                {stepTransitioning ? (
                  <MiniLogoLoader
                    key="mini-loader"
                    label={loaderText || extra.bookingM05.stepLoading}
                  />
                ) : confirmed ? (
                  <motion.div
                    key="confirmed"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    className="space-y-5"
                  >
                    <div className="flex flex-col items-center rounded-3xl border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] p-6 text-center">
                      <motion.div
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 20,
                        }}
                        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#34D17A]/20 text-[#2A4B43] dark:text-[#34D17A]"
                      >
                        <AnimatedIcon name="checkCircle" size={28} />
                      </motion.div>
                      <p className="mt-3 text-xs uppercase tracking-wider text-[var(--cg-on-surface-muted)]">
                        {dict.booking.referenceLabel}
                      </p>
                      <p className="mt-1 font-mono text-3xl font-semibold tracking-wider text-[var(--cg-primary)]">
                        {confirmed.code}
                      </p>
                      <p className="mt-1 text-sm font-medium text-[var(--cg-on-surface)]">
                        {confirmed.guestName}
                      </p>
                      <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs text-[var(--cg-on-surface-muted)] tabular-nums">
                        <span className="rounded-full bg-[var(--cg-surface-elevated)] px-3 py-1">
                          {formatLocalizedDate(confirmed.date, locale)} ·{" "}
                          {confirmed.time}
                        </span>
                        <span className="rounded-full bg-[var(--cg-surface-elevated)] px-3 py-1">
                          {confirmed.guests} {dict.booking.guestsUnit}
                        </span>
                      </div>
                      <p className="mt-3 text-xs font-medium text-[var(--cg-on-surface)]">
                        {confirmed.zone === "sala"
                          ? dict.booking.zoneSalaTitle
                          : dict.booking.zoneBarTitle}
                      </p>
                    </div>

                    {/* Action Buttons: .ics, Call, WhatsApp */}
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <a
                        href={confirmed.icsUrl}
                        className="flex items-center justify-center gap-2 rounded-full bg-[var(--cg-primary)] px-5 py-3 text-sm font-medium text-[var(--cg-on-primary)] transition-colors hover:bg-[var(--cg-primary-hover)] sm:col-span-2"
                      >
                        <AnimatedIcon name="download" size={18} />
                        <span>{dict.booking.downloadIcs}</span>
                      </a>
                      <a
                        href={BRAND.contact.phoneHref}
                        className="flex items-center justify-center gap-2 rounded-full border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-low)] px-4 py-2.5 text-sm font-medium hover:bg-[var(--cg-surface-container)]"
                      >
                        <AnimatedIcon name="call" size={16} />
                        <span className="tabular-nums">
                          {dict.booking.callUs}
                        </span>
                      </a>
                      <a
                        href={BRAND.contact.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 rounded-full border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-low)] px-4 py-2.5 text-sm font-medium hover:bg-[var(--cg-surface-container)]"
                      >
                        <AnimatedIcon name="whatsapp" size={16} />
                        <span>{dict.booking.whatsappUs}</span>
                      </a>
                    </div>

                    <div className="flex justify-between pt-1">
                      <button
                        type="button"
                        onClick={resetWizard}
                        className="text-xs font-medium text-[var(--cg-on-surface-muted)] underline underline-offset-4 hover:text-[var(--cg-on-surface)]"
                      >
                        {dict.booking.newBooking}
                      </button>
                      <button
                        type="button"
                        onClick={closeBooking}
                        className="text-xs font-medium text-[var(--cg-primary)] hover:underline"
                      >
                        {dict.booking.close}
                      </button>
                    </div>
                  </motion.div>
                ) : step === 1 ? (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-6"
                  >
                    {/* Dining Zone Selector */}
                    <div className="space-y-2.5">
                      <p className="text-sm font-medium">
                        {dict.booking.zoneLabel}
                      </p>
                      <div className="grid gap-3">
                        {(
                          [
                            {
                              id: "sala",
                              title: dict.booking.zoneSalaTitle,
                              desc: dict.booking.zoneSalaDesc,
                              icon: "restaurant",
                            },
                            {
                              id: "cocktail_bar",
                              title: dict.booking.zoneBarTitle,
                              desc: dict.booking.zoneBarDesc,
                              icon: "drink",
                            },
                          ] as const
                        ).map((item) => {
                          const selected = zone === item.id;
                          return (
                            <motion.button
                              key={item.id}
                              type="button"
                              whileTap={{ scale: 0.985 }}
                              onClick={() => setZone(item.id)}
                              className={cn(
                                "flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-colors",
                                selected
                                  ? "border-[var(--cg-primary)] bg-[var(--cg-primary-container)] text-[var(--cg-on-primary-container)]"
                                  : "border-[var(--cg-outline)] bg-[var(--cg-surface-low)] hover:bg-[var(--cg-surface-container)]"
                              )}
                            >
                              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black/5 dark:bg-white/10">
                                <AnimatedIcon
                                  name={item.icon}
                                  size={20}
                                  active={selected}
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-medium leading-snug">
                                  {item.title}
                                </p>
                                <p className="mt-1 text-xs opacity-80">
                                  {item.desc}
                                </p>
                              </div>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Rolling Spring Guest Counter (1..12) */}
                    <div className="space-y-2.5">
                      <p className="text-sm font-medium">
                        {dict.booking.guestsLabel}
                      </p>
                      <MotionGuestStepper
                        value={guests}
                        min={1}
                        max={12}
                        onChange={setGuests}
                        guestsUnit={dict.booking.guestsUnit}
                        upToHint={extra.bookingM05.upToGuestsHint}
                        largeGroupHint={extra.bookingM05.largeGroupHint}
                        decreaseLabel={extra.bookingM05.decreaseGuests}
                        increaseLabel={extra.bookingM05.increaseGuests}
                      />
                    </div>

                    <div className="flex justify-end pt-1">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() =>
                          transitionToStep(2, extra.bookingM05.slotsLoading)
                        }
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--cg-primary)] px-6 py-3 text-sm font-medium text-[var(--cg-on-primary)] hover:bg-[var(--cg-primary-hover)]"
                      >
                        <span>{dict.booking.next}</span>
                        <AnimatedIcon
                          name="arrowRight"
                          size={16}
                          animation="nudge"
                        />
                      </motion.button>
                    </div>
                  </motion.div>
                ) : step === 2 ? (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-5"
                  >
                    {/* Motion Calendar with Green Availability Indicators */}
                    {todayIso && (
                      <MotionAvailabilityCalendar
                        selectedDate={date || todayIso}
                        todayIso={todayIso}
                        locale={locale}
                        onSelectDate={setDate}
                        prevMonthLabel={extra.bookingM05.prevMonth}
                        nextMonthLabel={extra.bookingM05.nextMonth}
                        availableLegend={extra.bookingM05.availableLegend}
                      />
                    )}

                    {/* Available Shifts for Selected Date */}
                    <div className="space-y-3">
                      <p className="text-sm font-medium text-[var(--cg-on-surface)]">
                        {shiftsHeading}
                      </p>

                      {loadingSlots ? (
                        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                          {Array.from({ length: 8 }).map((_, idx) => (
                            <Skeleton key={idx} height={42} borderRadius={999} />
                          ))}
                        </div>
                      ) : slots.length === 0 ? (
                        <p className="rounded-2xl bg-[var(--cg-surface-low)] p-4 text-center text-sm text-[var(--cg-on-surface-muted)]">
                          {dict.booking.noSlots}
                        </p>
                      ) : (
                        <div className="space-y-4">
                          {/* Lunch Shift */}
                          {lunchSlots.length > 0 && (
                            <div className="space-y-2">
                              <p className="text-xs font-medium text-[var(--cg-on-surface-muted)]">
                                {extra.bookingM05.lunchShiftTitle}
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {lunchSlots.map((slot) => {
                                  const isSelected = selectedTime === slot.time;
                                  return (
                                    <motion.button
                                      key={slot.time}
                                      type="button"
                                      disabled={!slot.available}
                                      whileTap={{ scale: 0.93 }}
                                      animate={
                                        isSelected ? { scale: 1.04 } : { scale: 1 }
                                      }
                                      transition={{
                                        type: "spring",
                                        stiffness: 380,
                                        damping: 22,
                                      }}
                                      onClick={() => {
                                        setSelectedTime(slot.time);
                                        setSelectedService("lunch");
                                      }}
                                      className={cn(
                                        "min-w-[74px] rounded-full border px-3.5 py-2 text-sm font-medium tabular-nums transition-colors",
                                        !slot.available
                                          ? "cursor-not-allowed border-transparent bg-[var(--cg-surface-low)] opacity-40 line-through"
                                          : isSelected
                                          ? "border-[#6E1E32] bg-[#6E1E32] text-white shadow-sm"
                                          : "border-[#34D17A]/45 bg-[#34D17A]/10 text-[var(--cg-on-surface)] hover:border-[#34D17A] hover:bg-[#34D17A]/20"
                                      )}
                                    >
                                      {slot.time}
                                    </motion.button>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* Dinner & Cocktail Bar Shift */}
                          {dinnerSlots.length > 0 && (
                            <div className="space-y-2">
                              <p className="text-xs font-medium text-[var(--cg-on-surface-muted)]">
                                {extra.bookingM05.dinnerShiftTitle}
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {dinnerSlots.map((slot) => {
                                  const isSelected = selectedTime === slot.time;
                                  return (
                                    <motion.button
                                      key={slot.time}
                                      type="button"
                                      disabled={!slot.available}
                                      whileTap={{ scale: 0.93 }}
                                      animate={
                                        isSelected ? { scale: 1.04 } : { scale: 1 }
                                      }
                                      transition={{
                                        type: "spring",
                                        stiffness: 380,
                                        damping: 22,
                                      }}
                                      onClick={() => {
                                        setSelectedTime(slot.time);
                                        setSelectedService("dinner");
                                      }}
                                      className={cn(
                                        "min-w-[74px] rounded-full border px-3.5 py-2 text-sm font-medium tabular-nums transition-colors",
                                        !slot.available
                                          ? "cursor-not-allowed border-transparent bg-[var(--cg-surface-low)] opacity-40 line-through"
                                          : isSelected
                                          ? "border-[#6E1E32] bg-[#6E1E32] text-white shadow-sm"
                                          : "border-[#34D17A]/45 bg-[#34D17A]/10 text-[var(--cg-on-surface)] hover:border-[#34D17A] hover:bg-[#34D17A]/20"
                                      )}
                                    >
                                      {slot.time}
                                    </motion.button>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => transitionToStep(1)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cg-outline-strong)] px-4 py-2.5 text-sm font-medium hover:bg-[var(--cg-surface-low)]"
                      >
                        <AnimatedIcon name="arrowLeft" size={16} />
                        <span>{dict.booking.back}</span>
                      </button>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        disabled={!selectedTime}
                        onClick={() => transitionToStep(3)}
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--cg-primary)] px-6 py-2.5 text-sm font-medium text-[var(--cg-on-primary)] hover:bg-[var(--cg-primary-hover)] disabled:opacity-45"
                      >
                        <span>{dict.booking.next}</span>
                        <AnimatedIcon
                          name="arrowRight"
                          size={16}
                          animation="nudge"
                        />
                      </motion.button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="step-3"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.22 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    {/* Live Summary Pill */}
                    <div className="rounded-2xl border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] px-4 py-3 text-xs text-[var(--cg-on-surface-muted)] tabular-nums">
                      <span className="font-medium text-[var(--cg-on-surface)]">
                        {formatLocalizedDate(date, locale)} · {selectedTime}
                      </span>{" "}
                      · {guests} {dict.booking.guestsUnit} ·{" "}
                      {zone === "sala"
                        ? dict.booking.zoneSalaTitle
                        : dict.booking.zoneBarTitle}
                    </div>

                    {/* First Name & Last Name */}
                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="cg-guest-firstname"
                          className="mb-1 block text-xs font-medium"
                        >
                          {extra.bookingM05.firstNameLabel} *
                        </label>
                        <input
                          id="cg-guest-firstname"
                          required
                          minLength={1}
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder={extra.bookingM05.firstNamePlaceholder}
                          className="w-full rounded-2xl border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-low)] px-4 py-2.5 text-sm transition-colors focus:border-[var(--cg-primary)]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="cg-guest-lastname"
                          className="mb-1 block text-xs font-medium"
                        >
                          {extra.bookingM05.lastNameLabel} *
                        </label>
                        <input
                          id="cg-guest-lastname"
                          required
                          minLength={1}
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder={extra.bookingM05.lastNamePlaceholder}
                          className="w-full rounded-2xl border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-low)] px-4 py-2.5 text-sm transition-colors focus:border-[var(--cg-primary)]"
                        />
                      </div>

                      {/* International Phone with European Dial Code Selector */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="cg-guest-phone"
                          className="mb-1 block text-xs font-medium"
                        >
                          {dict.booking.phoneLabel} *
                        </label>
                        <div className="flex gap-2">
                          <select
                            aria-label={extra.bookingM05.dialCodeLabel}
                            value={dialCode}
                            onChange={(e) => setDialCode(e.target.value)}
                            className="w-28 shrink-0 rounded-2xl border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-low)] px-2.5 py-2.5 text-sm tabular-nums"
                          >
                            {DIAL_CODES.map((d) => (
                              <option key={d.code} value={d.code}>
                                {d.label}
                              </option>
                            ))}
                          </select>
                          <input
                            id="cg-guest-phone"
                            type="tel"
                            required
                            minLength={5}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="333 123 4567"
                            className="min-w-0 flex-1 rounded-2xl border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-low)] px-4 py-2.5 text-sm tabular-nums transition-colors focus:border-[var(--cg-primary)]"
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="cg-guest-email"
                          className="mb-1 block text-xs font-medium"
                        >
                          {dict.booking.emailLabel} *
                        </label>
                        <input
                          id="cg-guest-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={extra.bookingM05.emailPlaceholder}
                          className="w-full rounded-2xl border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-low)] px-4 py-2.5 text-sm transition-colors focus:border-[var(--cg-primary)]"
                        />
                      </div>

                      {/* Notes */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="cg-guest-notes"
                          className="mb-1 block text-xs font-medium"
                        >
                          {dict.booking.notesLabel}
                        </label>
                        <textarea
                          id="cg-guest-notes"
                          rows={2}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder={dict.booking.notesPlaceholder}
                          className="w-full rounded-2xl border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-low)] px-4 py-2.5 text-sm transition-colors focus:border-[var(--cg-primary)]"
                        />
                      </div>
                    </div>

                    {errorMsg && (
                      <p className="flex items-center gap-2 rounded-2xl bg-[var(--cg-primary-container)] px-4 py-2.5 text-xs font-medium text-[var(--cg-on-primary-container)]">
                        <AnimatedIcon name="alert" size={16} />
                        <span>{errorMsg}</span>
                      </p>
                    )}

                    {/* Direct Call & WhatsApp Concierge Fallbacks */}
                    <div className="rounded-2xl border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] p-3.5">
                      <p className="text-[11px] font-medium text-[var(--cg-on-surface-muted)]">
                        {extra.bookingM05.needHelpCall}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <a
                          href={BRAND.contact.phoneHref}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-elevated)] px-3.5 py-1.5 text-xs font-medium tabular-nums hover:border-[var(--cg-primary)] hover:text-[var(--cg-primary)]"
                        >
                          <AnimatedIcon name="call" size={14} />
                          <span>{BRAND.contact.phoneDisplay}</span>
                        </a>
                        <a
                          href={BRAND.contact.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-elevated)] px-3.5 py-1.5 text-xs font-medium tabular-nums hover:border-[var(--cg-secondary)] hover:text-[var(--cg-secondary)]"
                        >
                          <AnimatedIcon name="whatsapp" size={14} />
                          <span>WhatsApp · {BRAND.contact.whatsappDisplay}</span>
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={() => transitionToStep(2)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cg-outline-strong)] px-4 py-2.5 text-sm font-medium hover:bg-[var(--cg-surface-low)]"
                      >
                        <AnimatedIcon name="arrowLeft" size={16} />
                        <span>{dict.booking.back}</span>
                      </button>
                      <motion.button
                        type="submit"
                        whileTap={{ scale: 0.96 }}
                        disabled={submitting}
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--cg-primary)] px-6 py-2.5 text-sm font-medium text-[var(--cg-on-primary)] hover:bg-[var(--cg-primary-hover)] disabled:opacity-60"
                      >
                        <AnimatedIcon name="check" size={16} />
                        <span>
                          {submitting
                            ? dict.booking.submitting
                            : dict.booking.confirm}
                        </span>
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

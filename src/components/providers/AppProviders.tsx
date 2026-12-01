"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { SkeletonTheme } from "react-loading-skeleton";
import {
  DEFAULT_LOCALE,
  getDictionary,
  getLegalAndExtra,
  isSupportedLocale,
  type Dictionary,
  type FullExtraDict,
  type LocaleCode,
} from "@/i18n";

export type AtmosphereMode = "daylight" | "evening";

export interface CookieConsentState {
  decided: boolean;
  functional: true;
  statistics: boolean;
  marketing: boolean;
}

interface AppContextValue {
  atmosphere: AtmosphereMode;
  setAtmosphere: (mode: AtmosphereMode) => void;
  toggleAtmosphere: () => void;
  locale: LocaleCode;
  setLocale: (next: LocaleCode) => void;
  dict: Dictionary;
  extra: FullExtraDict;
  hydrated: boolean;
  consent: CookieConsentState;
  saveConsent: (prefs: { statistics: boolean; marketing: boolean }) => void;
  isCookiePrefsOpen: boolean;
  openCookiePrefs: () => void;
  closeCookiePrefs: () => void;
  isLanguageModalOpen: boolean;
  openLanguageModal: () => void;
  closeLanguageModal: () => void;
  isBookingOpen: boolean;
  bookingPresetZone: "sala" | "cocktail_bar" | null;
  openBooking: (zone?: "sala" | "cocktail_bar") => void;
  closeBooking: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const CONSENT_STORAGE_KEY = "cg_cookie_consent_v1";
const ATMOSPHERE_STORAGE_KEY = "cg_atmosphere_v1";

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split("=")[1] ?? "") : null;
}

function writeCookie(name: string, value: string, maxAgeSec = 31536000) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=${encodeURIComponent(
    value
  )}; Path=/; Max-Age=${maxAgeSec}; SameSite=Lax`;
}

export function AppProviders({
  children,
  initialLocale = DEFAULT_LOCALE,
}: {
  children: React.ReactNode;
  initialLocale?: LocaleCode;
}) {
  const [hydrated, setHydrated] = useState(false);
  const [atmosphere, setAtmosphereState] = useState<AtmosphereMode>("daylight");
  const [locale, setLocaleState] = useState<LocaleCode>(initialLocale);
  const [consent, setConsent] = useState<CookieConsentState>({
    decided: true, // Prevent banner flash before hydration
    functional: true,
    statistics: false,
    marketing: false,
  });

  const [isCookiePrefsOpen, setIsCookiePrefsOpen] = useState(false);
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingPresetZone, setBookingPresetZone] = useState<
    "sala" | "cocktail_bar" | null
  >(null);

  useEffect(() => {
    // 1. Restore locale from cookie or localStorage
    const cookieLocale = readCookie("locale");
    const lsLocale = window.localStorage.getItem("locale");
    const resolvedLocale = isSupportedLocale(cookieLocale)
      ? cookieLocale
      : isSupportedLocale(lsLocale)
      ? lsLocale
      : initialLocale;
    setLocaleState(resolvedLocale);
    document.documentElement.lang = resolvedLocale;

    // 2. Restore atmosphere (or auto-detect evening after 18:00)
    const savedAtm = window.localStorage.getItem(ATMOSPHERE_STORAGE_KEY);
    if (savedAtm === "daylight" || savedAtm === "evening") {
      setAtmosphereState(savedAtm);
      document.documentElement.setAttribute("data-atmosphere", savedAtm);
    } else {
      const hour = new Date().getHours();
      const autoMode: AtmosphereMode =
        hour >= 18 || hour < 6 ? "evening" : "daylight";
      setAtmosphereState(autoMode);
      document.documentElement.setAttribute("data-atmosphere", autoMode);
    }

    // 3. Restore GDPR cookie consent
    try {
      const rawConsent = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (rawConsent) {
        const parsed = JSON.parse(rawConsent) as Partial<CookieConsentState>;
        setConsent({
          decided: true,
          functional: true,
          statistics: Boolean(parsed.statistics),
          marketing: Boolean(parsed.marketing),
        });
      } else {
        setConsent({
          decided: false,
          functional: true,
          statistics: false,
          marketing: false,
        });
      }
    } catch {
      setConsent({
        decided: false,
        functional: true,
        statistics: false,
        marketing: false,
      });
    }

    setHydrated(true);
  }, [initialLocale]);

  const setAtmosphere = useCallback((mode: AtmosphereMode) => {
    setAtmosphereState(mode);
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-atmosphere", mode);
    }
    if (typeof window !== "undefined") {
      window.localStorage.setItem(ATMOSPHERE_STORAGE_KEY, mode);
    }
  }, []);

  const toggleAtmosphere = useCallback(() => {
    setAtmosphere(atmosphere === "daylight" ? "evening" : "daylight");
  }, [atmosphere, setAtmosphere]);

  const setLocale = useCallback((next: LocaleCode) => {
    setLocaleState(next);
    writeCookie("locale", next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("locale", next);
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
  }, []);

  const saveConsent = useCallback(
    (prefs: { statistics: boolean; marketing: boolean }) => {
      const nextState: CookieConsentState = {
        decided: true,
        functional: true,
        statistics: prefs.statistics,
        marketing: prefs.marketing,
      };
      setConsent(nextState);
      setIsCookiePrefsOpen(false);
      if (typeof window !== "undefined") {
        window.localStorage.setItem(
          CONSENT_STORAGE_KEY,
          JSON.stringify(nextState)
        );
      }
      writeCookie("cg_consent_stat", prefs.statistics ? "1" : "0");
      writeCookie("cg_consent_mkt", prefs.marketing ? "1" : "0");

      // Fire-and-forget GDPR consent audit log
      fetch("/api/consent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          functional: true,
          statistics: prefs.statistics,
          marketing: prefs.marketing,
          locale,
        }),
      }).catch(() => {});
    },
    [locale]
  );

  const openBooking = useCallback((zone?: "sala" | "cocktail_bar") => {
    setBookingPresetZone(zone ?? null);
    setIsBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsBookingOpen(false);
  }, []);

  const dict = useMemo(() => getDictionary(locale), [locale]);
  const extra = useMemo(() => getLegalAndExtra(locale), [locale]);

  const skeletonBase = atmosphere === "evening" ? "#2A1F23" : "#EAE0DA";
  const skeletonHighlight = atmosphere === "evening" ? "#3A2B30" : "#F5EFEB";

  const value = useMemo<AppContextValue>(
    () => ({
      atmosphere,
      setAtmosphere,
      toggleAtmosphere,
      locale,
      setLocale,
      dict,
      extra,
      hydrated,
      consent,
      saveConsent,
      isCookiePrefsOpen,
      openCookiePrefs: () => setIsCookiePrefsOpen(true),
      closeCookiePrefs: () => setIsCookiePrefsOpen(false),
      isLanguageModalOpen,
      openLanguageModal: () => setIsLanguageModalOpen(true),
      closeLanguageModal: () => setIsLanguageModalOpen(false),
      isBookingOpen,
      bookingPresetZone,
      openBooking,
      closeBooking,
    }),
    [
      atmosphere,
      setAtmosphere,
      toggleAtmosphere,
      locale,
      setLocale,
      dict,
      extra,
      hydrated,
      consent,
      saveConsent,
      isCookiePrefsOpen,
      isLanguageModalOpen,
      isBookingOpen,
      bookingPresetZone,
      openBooking,
      closeBooking,
    ]
  );

  return (
    <AppContext.Provider value={value}>
      <SkeletonTheme
        baseColor={skeletonBase}
        highlightColor={skeletonHighlight}
        borderRadius={12}
      >
        {children}
      </SkeletonTheme>
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProviders");
  }
  return ctx;
}

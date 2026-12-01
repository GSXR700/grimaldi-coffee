import { DEFAULT_LOCALE, type LocaleCode } from "@/i18n/locales";
import type { Dictionary } from "@/i18n/types";
import { DICTIONARIES_WEST } from "@/i18n/dictionaries-west";
import { DICTIONARIES_NORDIC } from "@/i18n/dictionaries-nordic";
import { DICTIONARIES_EAST } from "@/i18n/dictionaries-east";
import {
  LEGAL_AND_EXTRA,
  type LegalAndExtraDict,
} from "@/i18n/legal-and-extra";
import {
  MISSION04_TRANSLATIONS,
  type Mission04ExtraDict,
} from "@/i18n/mission04-translations";
import {
  MISSION05_TRANSLATIONS,
  type Mission05ExtraDict,
} from "@/i18n/mission05-translations";

export type FullExtraDict = LegalAndExtraDict &
  Mission04ExtraDict &
  Mission05ExtraDict;

export const DICTIONARIES: Record<LocaleCode, Dictionary> = {
  ...DICTIONARIES_WEST,
  ...DICTIONARIES_NORDIC,
  ...DICTIONARIES_EAST,
};

export function getDictionary(locale: LocaleCode): Dictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES[DEFAULT_LOCALE];
}

export function getLegalAndExtra(locale: LocaleCode): FullExtraDict {
  const base = LEGAL_AND_EXTRA[locale] ?? LEGAL_AND_EXTRA[DEFAULT_LOCALE];
  const m04 =
    MISSION04_TRANSLATIONS[locale] ?? MISSION04_TRANSLATIONS[DEFAULT_LOCALE];
  const m05 =
    MISSION05_TRANSLATIONS[locale] ?? MISSION05_TRANSLATIONS[DEFAULT_LOCALE];
  return { ...base, ...m04, ...m05 };
}

export function formatLocalizedDate(
  dateIso: string,
  locale: LocaleCode
): string {
  const parts = dateIso.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateIso;
  const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  try {
    return new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(dt);
  } catch {
    return dateIso;
  }
}

export {
  DEFAULT_LOCALE,
  LOCALES_META,
  SUPPORTED_LOCALES,
  isSupportedLocale,
} from "@/i18n/locales";
export type { LocaleCode, LocaleMeta } from "@/i18n/locales";
export type { Dictionary } from "@/i18n/types";
export { LEGAL_AND_EXTRA } from "@/i18n/legal-and-extra";
export type { LegalAndExtraDict } from "@/i18n/legal-and-extra";
export { MISSION04_TRANSLATIONS } from "@/i18n/mission04-translations";
export type { Mission04ExtraDict } from "@/i18n/mission04-translations";
export { MISSION05_TRANSLATIONS } from "@/i18n/mission05-translations";
export type {
  MenuSubcategoryId,
  Mission05ExtraDict,
} from "@/i18n/mission05-translations";
export { EVENT_TRANSLATIONS } from "@/i18n/events-translations";
export { MENU_TRANSLATIONS, getLocalizedMenuCopy } from "@/i18n/menu-translations";

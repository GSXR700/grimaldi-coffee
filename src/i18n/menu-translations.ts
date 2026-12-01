import { DEFAULT_LOCALE, type LocaleCode } from "@/i18n/locales";
import { MENU_TRANSLATIONS_WEST } from "@/i18n/menu-translations-west";
import { MENU_TRANSLATIONS_NORDIC } from "@/i18n/menu-translations-nordic";
import { MENU_TRANSLATIONS_EAST } from "@/i18n/menu-translations-east";

export interface MenuItemTranslation {
  description: string;
  note?: string;
}

export type MenuItemTranslationMap = Record<string, MenuItemTranslation>;

export const MENU_TRANSLATIONS: Record<LocaleCode, MenuItemTranslationMap> = {
  ...MENU_TRANSLATIONS_WEST,
  ...MENU_TRANSLATIONS_NORDIC,
  ...MENU_TRANSLATIONS_EAST,
};

export function getLocalizedMenuCopy(
  locale: LocaleCode,
  itemId: string
): MenuItemTranslation | undefined {
  return (
    MENU_TRANSLATIONS[locale]?.[itemId] ??
    MENU_TRANSLATIONS[DEFAULT_LOCALE]?.[itemId]
  );
}

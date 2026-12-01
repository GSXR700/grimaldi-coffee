export const SUPPORTED_LOCALES = [
  "it",
  "en",
  "de",
  "fr",
  "es",
  "pt",
  "nl",
  "el",
  "sv",
  "fi",
  "da",
  "no",
  "is",
  "pl",
  "cs",
  "sk",
  "hu",
  "ro",
  "hr",
  "sl",
  "bg",
  "et",
  "lv",
  "lt",
] as const;

export type LocaleCode = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: LocaleCode = "it";

export interface LocaleMeta {
  code: LocaleCode;
  nativeName: string;
  englishName: string;
  region: "primary" | "west" | "nordic" | "east";
}

export const LOCALES_META: readonly LocaleMeta[] = [
  { code: "it", nativeName: "Italiano", englishName: "Italian", region: "primary" },
  { code: "en", nativeName: "English", englishName: "English", region: "west" },
  { code: "de", nativeName: "Deutsch", englishName: "German", region: "west" },
  { code: "fr", nativeName: "Français", englishName: "French", region: "west" },
  { code: "es", nativeName: "Español", englishName: "Spanish", region: "west" },
  { code: "pt", nativeName: "Português", englishName: "Portuguese", region: "west" },
  { code: "nl", nativeName: "Nederlands", englishName: "Dutch", region: "west" },
  { code: "el", nativeName: "Ελληνικά", englishName: "Greek", region: "west" },
  { code: "sv", nativeName: "Svenska", englishName: "Swedish", region: "nordic" },
  { code: "fi", nativeName: "Suomi", englishName: "Finnish", region: "nordic" },
  { code: "da", nativeName: "Dansk", englishName: "Danish", region: "nordic" },
  { code: "no", nativeName: "Norsk", englishName: "Norwegian", region: "nordic" },
  { code: "is", nativeName: "Íslenska", englishName: "Icelandic", region: "nordic" },
  { code: "pl", nativeName: "Polski", englishName: "Polish", region: "east" },
  { code: "cs", nativeName: "Čeština", englishName: "Czech", region: "east" },
  { code: "sk", nativeName: "Slovenčina", englishName: "Slovak", region: "east" },
  { code: "hu", nativeName: "Magyar", englishName: "Hungarian", region: "east" },
  { code: "ro", nativeName: "Română", englishName: "Romanian", region: "east" },
  { code: "hr", nativeName: "Hrvatski", englishName: "Croatian", region: "east" },
  { code: "sl", nativeName: "Slovenščina", englishName: "Slovenian", region: "east" },
  { code: "bg", nativeName: "Български", englishName: "Bulgarian", region: "east" },
  { code: "et", nativeName: "Eesti", englishName: "Estonian", region: "east" },
  { code: "lv", nativeName: "Latviešu", englishName: "Latvian", region: "east" },
  { code: "lt", nativeName: "Lietuvių", englishName: "Lithuanian", region: "east" },
] as const;

export function isSupportedLocale(value: string | undefined | null): value is LocaleCode {
  if (!value) return false;
  return (SUPPORTED_LOCALES as readonly string[]).includes(value.toLowerCase());
}

import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");

const EXPECTED_LOCALES = [
  "it", "en", "de", "fr", "es", "pt", "nl", "el",
  "sv", "fi", "da", "no", "is",
  "pl", "cs", "sk", "hu", "ro", "hr", "sl", "bg", "et", "lv", "lt",
];

// 1. Scan src/components and src/app (excluding api & metadata) for stray hardcoded Italian UI words
const ITALIAN_LEAK_PATTERNS = [
  /Navigazione principale/i,
  /Navigazione mobile/i,
  /Torna a /i,
  /Titolare del Trattamento/i,
  /Gestisci preferenze cookie/i,
  /Ultimo aggiornamento/i,
  /Consulta la Cookie Policy/i,
  /Prenota un tavolo/i,
  /Esplora il menu/i,
  /Lista Allergeni/i,
  /Prossimi Eventi/i,
  /Archivio Eventi/i,
  /Lun–Dom/,
  /Fino a 12 persone/i,
  /Turni disponibili/i,
  /Informazioni Cliente/i,
];

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "api" || entry.name === "i18n" || entry.name === "data") continue;
      walkFiles(full, out);
    } else if (entry.name.endsWith(".tsx") || entry.name.endsWith(".ts")) {
      if (entry.name === "layout.tsx") continue; // SEO default metadata
      out.push(full);
    }
  }
  return out;
}

const uiFiles = [
  ...walkFiles(path.join(SRC_DIR, "components")),
  ...walkFiles(path.join(SRC_DIR, "app")),
];

const leaks = [];
for (const file of uiFiles) {
  const content = fs.readFileSync(file, "utf8");
  for (const re of ITALIAN_LEAK_PATTERNS) {
    if (re.test(content)) {
      leaks.push({ file: path.relative(ROOT, file), pattern: re.source });
    }
  }
}

// 2. Verify all 24 locale blocks exist across all i18n modules
function checkLocalePresence(files, label) {
  const combined = files
    .map((f) => fs.readFileSync(path.join(SRC_DIR, "i18n", f), "utf8"))
    .join("\n");
  const missing = EXPECTED_LOCALES.filter(
    (loc) => !new RegExp(`\\b${loc}:\\s*\\{`).test(combined)
  );
  if (missing.length > 0) {
    throw new Error(`${label} missing locales: ${missing.join(", ")}`);
  }
}

checkLocalePresence(
  ["dictionaries-west.ts", "dictionaries-nordic.ts", "dictionaries-east.ts"],
  "DICTIONARIES"
);
checkLocalePresence(["legal-and-extra.ts"], "LEGAL_AND_EXTRA");
checkLocalePresence(["mission04-translations.ts"], "MISSION04_TRANSLATIONS");
checkLocalePresence(["mission05-translations.ts"], "MISSION05_TRANSLATIONS");
checkLocalePresence(["events-translations.ts"], "EVENT_TRANSLATIONS");

// 3. Verify all 4 event IDs appear in all 24 event translation maps
const eventsDataRaw = fs.readFileSync(path.join(SRC_DIR, "data", "events-data.ts"), "utf8");
const eventIds = [...eventsDataRaw.matchAll(/id:\s*"([^"]+)"/g)].map((m) => m[1]);
const eventTransRaw = fs.readFileSync(
  path.join(SRC_DIR, "i18n", "events-translations.ts"),
  "utf8"
);
const missingEventIds = [];
for (const id of eventIds) {
  const count = (eventTransRaw.match(new RegExp(`"${id}":`, "g")) ?? []).length;
  if (count !== 24) {
    missingEventIds.push(`${id} (found ${count}/24)`);
  }
}

// 4. Verify all Mission 04 keys appear in all 24 locales
const m04Raw = fs.readFileSync(
  path.join(SRC_DIR, "i18n", "mission04-translations.ts"),
  "utf8"
);
const m04Keys = [
  "zoomIn", "zoomOut", "locateMe", "recenterRestaurant", "locating",
  "locationDenied", "locationUnavailable", "openInGoogleMaps", "openInAppleMaps",
  "viewDishDetails", "close", "allergensLabel", "noAllergens", "bookTableForDish", "photoAlt",
];
const missingM04Keys = [];
for (const key of m04Keys) {
  const count = (m04Raw.match(new RegExp(`\\b${key}:\\s*"`, "g")) ?? []).length;
  if (count !== 24) {
    missingM04Keys.push(`${key} (found ${count}/24)`);
  }
}

// 5. Verify all Mission 05 keys appear in all 24 locales
const m05Raw = fs.readFileSync(
  path.join(SRC_DIR, "i18n", "mission05-translations.ts"),
  "utf8"
);
const m05Keys = [
  "allSubcategories",
  "lunch_dishes", "lunch_cocktails", "lunch_classics", "lunch_beverage",
  "dinner_antipasti", "dinner_primi", "dinner_secondi", "dinner_dessert",
  "pizza_classiche", "pizza_tre_cotture", "pizza_speciali",
  "cocktail_signature", "cocktail_classici", "cocktail_mocktail", "cocktail_glass_beer", "cocktail_tapas",
  "wine_sparkling", "wine_white", "wine_rose", "wine_red", "wine_dessert",
  "chefKitchenSigned", "chefPizzaSigned", "copertoNotice", "foodSafetyFootnote",
  "veganBadge", "alcoholFreeBadge", "lactoseFreeAvailable", "perGlassLabel",
  "tastingProfileLabel", "producerLabel", "regionLabel", "allRegions", "grapeLabel", "allergenNumbersHint",
  "stepLoading", "slotsLoading", "upToGuestsHint", "largeGroupHint",
  "decreaseGuests", "increaseGuests", "prevMonth", "nextMonth",
  "availableShiftsFor", "lunchShiftTitle", "dinnerShiftTitle", "availableLegend",
  "firstNameLabel", "lastNameLabel", "firstNamePlaceholder", "lastNamePlaceholder",
  "dialCodeLabel", "emailPlaceholder", "needHelpCall", "viewEventDetails",
];
const missingM05Keys = [];
for (const key of m05Keys) {
  const count = (m05Raw.match(new RegExp(`\\b${key}:\\s*\\n?\\s*"`, "g")) ?? []).length;
  if (count !== 24) {
    missingM05Keys.push(`${key} (found ${count}/24)`);
  }
}

if (leaks.length > 0) {
  console.error("HARDCODED ITALIAN LEAKS FOUND:", leaks);
  process.exit(1);
}
if (missingEventIds.length > 0) {
  console.error("EVENT TRANSLATION PARITY ERRORS:", missingEventIds);
  process.exit(1);
}
if (missingM04Keys.length > 0) {
  console.error("MISSION 04 TRANSLATION PARITY ERRORS:", missingM04Keys);
  process.exit(1);
}
if (missingM05Keys.length > 0) {
  console.error("MISSION 05 TRANSLATION PARITY ERRORS:", missingM05Keys);
  process.exit(1);
}

console.log(
  `I18N PARITY OK: 24/24 locales verified, ${eventIds.length}x24 events, ${m04Keys.length}x24 M04 keys, ${m05Keys.length}x24 M05 keys, 0 hardcoded Italian leaks in UI.`
);

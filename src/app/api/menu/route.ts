import { NextResponse } from "next/server";
import { EU_ALLERGENS, MENU_ITEMS } from "@/data/menu-data";
import { WINE_REGIONS } from "@/data/wine-list-data";
import {
  DEFAULT_LOCALE,
  getLocalizedMenuCopy,
  isSupportedLocale,
  type LocaleCode,
} from "@/i18n";
import { menuQuerySchema } from "@/lib/validation";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = menuQuerySchema.safeParse({
    category: searchParams.get("category") ?? "all",
    subcategory: searchParams.get("subcategory") ?? undefined,
    region: searchParams.get("region") ?? undefined,
    exclude: searchParams.get("exclude") ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "INVALID_QUERY", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const rawLocale = searchParams.get("locale");
  const locale: LocaleCode = isSupportedLocale(rawLocale)
    ? rawLocale
    : DEFAULT_LOCALE;

  const { category, subcategory, region, exclude } = parsed.data;
  const excludeSet = new Set(exclude);

  const items = MENU_ITEMS.filter((item) => {
    if (category !== "all" && item.category !== category) {
      return false;
    }
    if (subcategory && subcategory !== "all" && item.subcategory !== subcategory) {
      return false;
    }
    if (region && region !== "all" && item.region !== region) {
      return false;
    }
    if (excludeSet.size > 0) {
      return !item.allergens.some((a) => excludeSet.has(a));
    }
    return true;
  }).map((item) => {
    const localized = getLocalizedMenuCopy(locale, item.id);
    return {
      ...item,
      description: localized?.description ?? item.description,
      note: localized?.note ?? item.note,
    };
  });

  return NextResponse.json(
    {
      locale,
      category,
      subcategory: subcategory ?? "all",
      region: region ?? "all",
      wineRegions: WINE_REGIONS,
      excludedAllergens: exclude,
      allAllergens: EU_ALLERGENS,
      total: items.length,
      items,
    },
    { status: 200 }
  );
}

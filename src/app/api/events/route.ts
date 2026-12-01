import { NextResponse } from "next/server";
import { EVENTS_CATALOG, partitionEventsByDate, type GrimaldiEvent } from "@/data/events-data";
import {
  DEFAULT_LOCALE,
  EVENT_TRANSLATIONS,
  isSupportedLocale,
  type LocaleCode,
} from "@/i18n";

function localizeEvent(ev: GrimaldiEvent, locale: LocaleCode): GrimaldiEvent {
  const copy =
    EVENT_TRANSLATIONS[locale]?.[ev.id] ??
    EVENT_TRANSLATIONS[DEFAULT_LOCALE]?.[ev.id];
  if (!copy) return ev;
  return {
    ...ev,
    title: copy.title,
    subtitle: copy.subtitle,
    description: copy.description,
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawLocale = searchParams.get("locale");
  const locale: LocaleCode = isSupportedLocale(rawLocale)
    ? rawLocale
    : DEFAULT_LOCALE;

  const todayIso = new Date().toISOString().slice(0, 10);
  const { upcoming, archived } = partitionEventsByDate(
    EVENTS_CATALOG,
    todayIso
  );

  return NextResponse.json(
    {
      locale,
      referenceDate: todayIso,
      upcoming: upcoming.map((ev) => localizeEvent(ev, locale)),
      archived: archived.map((ev) => localizeEvent(ev, locale)),
    },
    { status: 200 }
  );
}

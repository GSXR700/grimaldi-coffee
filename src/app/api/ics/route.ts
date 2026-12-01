import { NextResponse } from "next/server";
import { BRAND, DINING_ZONES } from "@/data/brand";
import { icsQuerySchema } from "@/lib/validation";

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function formatIcsDateTime(dateIso: string, timeHm: string, addHours = 0): string {
  const [y, m, d] = dateIso.split("-").map(Number);
  const [hh, mm] = timeHm.split(":").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, hh + addHours, mm, 0));
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${dt.getUTCFullYear()}${pad(dt.getUTCMonth() + 1)}${pad(
    dt.getUTCDate()
  )}T${pad(dt.getUTCHours())}${pad(dt.getUTCMinutes())}00`;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = icsQuerySchema.safeParse({
    code: searchParams.get("code") ?? "",
    date: searchParams.get("date") ?? "",
    time: searchParams.get("time") ?? "",
    zone: searchParams.get("zone") ?? "sala",
    guests: searchParams.get("guests") ?? "2",
    name: searchParams.get("name") ?? "Ospite",
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "INVALID_ICS_PARAMS", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { code, date, time, zone, guests, name } = parsed.data;
  const zoneObj = DINING_ZONES.find((z) => z.id === zone);
  const zoneName = zoneObj?.officialName ?? "Sala Cucina Conviviale e Pizzeria Napoletana";

  const dtStamp = new Date()
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
  const dtStart = formatIcsDateTime(date, time, 0);
  const dtEnd = formatIcsDateTime(date, time, 2);

  const summary = escapeIcsText(`${BRAND.name} · Prenotazione ${code}`);
  const location = escapeIcsText(BRAND.address.full);
  const description = escapeIcsText(
    `Prenotazione confermata per ${name} (${guests} ospiti)\nZona: ${zoneName}\nCodice: ${code}\nTel: ${BRAND.contact.phoneDisplay}\nWhatsApp: ${BRAND.contact.whatsappDisplay}`
  );

  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Cafe Grimaldi//Table Reservation//IT",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${code}@cafegrimaldi.com`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART;TZID=Europe/Rome:${dtStart}`,
    `DTEND;TZID=Europe/Rome:${dtEnd}`,
    `SUMMARY:${summary}`,
    `LOCATION:${location}`,
    `GEO:${BRAND.coordinates.lat};${BRAND.coordinates.lng}`,
    `DESCRIPTION:${description}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");

  return new NextResponse(icsLines, {
    status: 200,
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="cafe-grimaldi-${code}.ics"`,
      "Cache-Control": "no-store",
    },
  });
}

import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  createReservation,
  getAvailableSlots,
} from "@/lib/reservations-store";
import {
  createReservationSchema,
  reservationSlotsQuerySchema,
} from "@/lib/validation";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = reservationSlotsQuerySchema.safeParse({
    date: searchParams.get("date") ?? new Date().toISOString().slice(0, 10),
    zone: searchParams.get("zone") ?? "sala",
    service: searchParams.get("service") ?? "all",
    guests: searchParams.get("guests") ?? "2",
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "INVALID_QUERY", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const slots = await getAvailableSlots(parsed.data);

  return NextResponse.json(
    {
      date: parsed.data.date,
      zone: parsed.data.zone,
      service: parsed.data.service,
      guests: parsed.data.guests,
      slots,
    },
    { status: 200 }
  );
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`reservations:${ip}`, 10, 60_000);

  if (!rl.allowed) {
    return NextResponse.json(
      { error: "RATE_LIMITED", retryAfterSec: rl.retryAfterSec },
      {
        status: 429,
        headers: { "Retry-After": String(rl.retryAfterSec) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  const parsed = createReservationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "VALIDATION_ERROR", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const reservation = await createReservation(parsed.data);
    const icsUrl = `/api/ics?code=${encodeURIComponent(
      reservation.code
    )}&date=${encodeURIComponent(reservation.date)}&time=${encodeURIComponent(
      reservation.time
    )}&zone=${encodeURIComponent(reservation.zone)}&guests=${
      reservation.guests
    }&name=${encodeURIComponent(reservation.guestName)}`;

    return NextResponse.json(
      {
        reservation,
        icsUrl,
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof Error && err.message === "SLOT_UNAVAILABLE") {
      return NextResponse.json(
        { error: "SLOT_UNAVAILABLE" },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: "INTERNAL_ERROR" }, { status: 500 });
  }
}

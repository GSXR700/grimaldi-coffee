import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { DINING_ZONES, type DiningZoneId } from "@/data/brand";
import type { CreateReservationInput } from "@/lib/validation";

export type ServiceWindow = "lunch" | "dinner";

export interface ReservationRecord extends CreateReservationInput {
  code: string;
  createdAt: string;
  status: "confirmed";
}

export interface TimeSlotAvailability {
  time: string;
  service: ServiceWindow;
  available: boolean;
  remainingSeats: number;
}

export const LUNCH_SLOTS = [
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
] as const;

export const DINNER_SLOTS = [
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
] as const;

const DATA_DIR = path.join(process.cwd(), "data");
const RESERVATIONS_FILE = path.join(DATA_DIR, "reservations.json");

let memoryFallback: ReservationRecord[] = [];

async function readReservations(): Promise<ReservationRecord[]> {
  try {
    const raw = await fs.readFile(RESERVATIONS_FILE, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      memoryFallback = parsed as ReservationRecord[];
      return memoryFallback;
    }
    return memoryFallback;
  } catch {
    return memoryFallback;
  }
}

async function writeReservations(records: ReservationRecord[]): Promise<void> {
  memoryFallback = records;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(
      RESERVATIONS_FILE,
      JSON.stringify(records, null, 2),
      "utf8"
    );
  } catch {
    // Graceful fallback to in-memory store in read-only environments
  }
}

function generateBookingCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.randomBytes(5);
  let suffix = "";
  for (let i = 0; i < 5; i++) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }
  return `GR-${suffix}`;
}

export function getZoneCapacity(zone: DiningZoneId): number {
  const found = DINING_ZONES.find((z) => z.id === zone);
  return found ? found.capacityPerSlot : 20;
}

export async function getAvailableSlots(params: {
  date: string;
  zone: DiningZoneId;
  service: ServiceWindow | "all";
  guests: number;
}): Promise<TimeSlotAvailability[]> {
  const records = await readReservations();
  const capacity = getZoneCapacity(params.zone);

  const pairs: Array<{ time: string; service: ServiceWindow }> =
    params.service === "lunch"
      ? LUNCH_SLOTS.map((time) => ({ time, service: "lunch" }))
      : params.service === "dinner"
      ? DINNER_SLOTS.map((time) => ({ time, service: "dinner" }))
      : [
          ...LUNCH_SLOTS.map((time) => ({ time, service: "lunch" as const })),
          ...DINNER_SLOTS.map((time) => ({ time, service: "dinner" as const })),
        ];

  return pairs.map(({ time, service }) => {
    const bookedSeats = records
      .filter(
        (r) =>
          r.date === params.date &&
          r.zone === params.zone &&
          r.time === time &&
          r.status === "confirmed"
      )
      .reduce((acc, r) => acc + r.guests, 0);

    const remainingSeats = Math.max(0, capacity - bookedSeats);
    return {
      time,
      service,
      remainingSeats,
      available: remainingSeats >= params.guests,
    };
  });
}

export async function createReservation(
  input: CreateReservationInput
): Promise<ReservationRecord> {
  const records = await readReservations();
  const slots = await getAvailableSlots({
    date: input.date,
    zone: input.zone,
    service: input.service,
    guests: input.guests,
  });

  const targetSlot = slots.find((s) => s.time === input.time);
  if (!targetSlot || !targetSlot.available) {
    throw new Error("SLOT_UNAVAILABLE");
  }

  let code = generateBookingCode();
  const existingCodes = new Set(records.map((r) => r.code));
  while (existingCodes.has(code)) {
    code = generateBookingCode();
  }

  const record: ReservationRecord = {
    ...input,
    code,
    createdAt: new Date().toISOString(),
    status: "confirmed",
  };

  records.push(record);
  await writeReservations(records);
  return record;
}

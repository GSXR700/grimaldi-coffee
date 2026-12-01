import { z } from "zod";
import { EU_ALLERGENS } from "@/data/menu-data";

export const diningZoneSchema = z.enum(["sala", "cocktail_bar"]);
export const serviceWindowSchema = z.enum(["lunch", "dinner"]);
export const serviceQuerySchema = z.enum(["lunch", "dinner", "all"]);

export const reservationSlotsQuerySchema = z.object({
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)"),
  zone: diningZoneSchema.default("sala"),
  service: serviceQuerySchema.default("all"),
  guests: z.coerce.number().int().min(1).max(20).default(2),
});

export const createReservationSchema = z
  .object({
    zone: diningZoneSchema,
    service: serviceWindowSchema,
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)"),
    time: z.string().regex(/^\d{2}:\d{2}$/, "Invalid time format (HH:MM)"),
    guests: z.coerce.number().int().min(1).max(20),
    firstName: z.string().trim().min(1).max(60).optional(),
    lastName: z.string().trim().min(1).max(60).optional(),
    guestName: z.string().trim().min(2).max(120).optional(),
    dialCode: z
      .string()
      .trim()
      .regex(/^\+\d{1,4}$/, "Invalid dial code")
      .optional()
      .default("+39"),
    phone: z
      .string()
      .trim()
      .min(5)
      .max(30)
      .regex(/^[+\d\s().-]+$/, "Invalid phone number"),
    email: z.string().trim().email().max(120),
    notes: z.string().trim().max(500).optional().default(""),
    locale: z.string().trim().min(2).max(5).optional().default("it"),
  })
  .refine(
    (data) =>
      Boolean(data.guestName) ||
      (Boolean(data.firstName) && Boolean(data.lastName)),
    {
      message: "Guest first and last name are required",
      path: ["firstName"],
    }
  )
  .transform((data) => {
    const resolvedGuestName =
      data.guestName ??
      `${data.firstName ?? ""} ${data.lastName ?? ""}`.trim();
    const resolvedPhone = data.phone.startsWith("+")
      ? data.phone
      : `${data.dialCode} ${data.phone}`.trim();
    return {
      zone: data.zone,
      service: data.service,
      date: data.date,
      time: data.time,
      guests: data.guests,
      firstName: data.firstName ?? resolvedGuestName.split(" ")[0] ?? "",
      lastName:
        data.lastName ??
        resolvedGuestName.split(" ").slice(1).join(" ") ??
        "",
      guestName: resolvedGuestName,
      dialCode: data.dialCode,
      phone: resolvedPhone,
      email: data.email,
      notes: data.notes,
      locale: data.locale,
    };
  });

export type CreateReservationInput = z.infer<typeof createReservationSchema>;

export const menuQuerySchema = z.object({
  category: z
    .enum(["all", "lunch", "dinner", "pizzeria", "cocktails", "wine"])
    .optional()
    .default("all"),
  subcategory: z.string().trim().max(40).optional(),
  region: z.string().trim().max(60).optional(),
  exclude: z
    .string()
    .optional()
    .transform((val) => {
      if (!val) return [];
      const validSet = new Set<string>(EU_ALLERGENS);
      return val
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter((s) => validSet.has(s));
    }),
});

export const icsQuerySchema = z.object({
  code: z
    .string()
    .trim()
    .regex(/^GR-[A-Z0-9]{5}$/, "Invalid booking code"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  zone: diningZoneSchema.default("sala"),
  guests: z.coerce.number().int().min(1).max(20).default(2),
  name: z.string().trim().min(1).max(120).optional().default("Guest"),
});

export const consentLogSchema = z.object({
  functional: z.literal(true),
  statistics: z.boolean(),
  marketing: z.boolean(),
  locale: z.string().trim().min(2).max(5).default("it"),
});

export interface GrimaldiEvent {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  dateIso: string; // YYYY-MM-DD
  timeRange: string;
  host?: string;
  pricePerGuestEur?: number;
  spotsTotal: number;
  spotsRemaining: number;
  image: string;
  featured?: boolean;
  zone: "sala" | "cocktail_bar";
}

export const EVENTS_CATALOG: readonly GrimaldiEvent[] = [
  {
    id: "pizza-champagne-2026-winter",
    slug: "pizza-e-champagne-edizione-invernale",
    title: "Pizza & Champagne",
    subtitle: "Cinque calici, cinque pizze d'autore e cinque storie da raccontare",
    description:
      "Lo Champagne incontra la pizza d'autore in un viaggio sensoriale che unisce tradizione, creatività e alta gastronomia. Cinque calici, cinque pizze e cinque storie da raccontare. Degustazione guidata da Alessandro Federzoni, con approfondimenti su terroir, vitigni e filosofia produttiva della Maison e dei Vigneron protagonisti della serata.",
    dateIso: "2026-12-18",
    timeRange: "20:00 – 23:30",
    host: "Alessandro Federzoni",
    pricePerGuestEur: 75,
    spotsTotal: 36,
    spotsRemaining: 11,
    image: "/images/events/pizza-champagne-2026-winter.webp",
    featured: true,
    zone: "sala",
  },
  {
    id: "aperitivo-vinile-versilia-2026",
    slug: "aperitivo-vinile-cocktail-bar",
    title: "Versilia Vinyl Aperitivo",
    subtitle: "Selezione jazz & balearic su vinile al Cocktail Bar",
    description:
      "Dalle 18:30 il Cocktail Bar si accende con signature drink botanici, focacce calde appena sfornate e un set esclusivo in vinile dedicato alla costa tirrenica.",
    dateIso: "2026-12-12",
    timeRange: "18:30 – 22:30",
    host: "Resident Mixology Team",
    spotsTotal: 45,
    spotsRemaining: 19,
    image: "/images/events/aperitivo-vinile-versilia-2026.webp",
    zone: "cocktail_bar",
  },
  {
    id: "pizza-champagne-archive-summer",
    slug: "pizza-e-champagne-estate-2026",
    title: "Pizza & Champagne · Edizione d'Estate",
    subtitle: "Vigneron della Côte des Blancs & impasti contemporanei",
    description:
      "Serata sold-out dedicata agli abbinamenti tra pizze contemporanee ad alta idratazione e Champagne Blanc de Blancs di piccoli produttori indipendenti.",
    dateIso: "2026-07-24",
    timeRange: "20:30 – 23:45",
    host: "Alessandro Federzoni",
    pricePerGuestEur: 75,
    spotsTotal: 40,
    spotsRemaining: 0,
    image: "/images/events/pizza-champagne-archive-summer.webp",
    zone: "sala",
  },
  {
    id: "centenario-grimaldi-1925-2025",
    slug: "centenario-cafe-grimaldi-1925",
    title: "1925–2025 · Cent'Anni in Versilia",
    subtitle: "Cena conviviale e brindisi celebrativo a Marina di Pietrasanta",
    description:
      "Un secolo di storia condivisa tra generazioni: un percorso gastronomico che rilegge i sapori storici della Versilia insieme ai nostri cocktail d'archivio.",
    dateIso: "2025-09-14",
    timeRange: "19:30 – 01:00",
    host: "Famiglia Grimaldi",
    spotsTotal: 80,
    spotsRemaining: 0,
    image: "/images/events/centenario-grimaldi-1925-2025.webp",
    zone: "sala",
  },
];

export function partitionEventsByDate(
  events: readonly GrimaldiEvent[],
  referenceDateIso: string = new Date().toISOString().slice(0, 10)
): {
  upcoming: GrimaldiEvent[];
  archived: GrimaldiEvent[];
} {
  const upcoming: GrimaldiEvent[] = [];
  const archived: GrimaldiEvent[] = [];

  for (const ev of events) {
    if (ev.dateIso >= referenceDateIso) {
      upcoming.push(ev);
    } else {
      archived.push(ev);
    }
  }

  upcoming.sort((a, b) => a.dateIso.localeCompare(b.dateIso));
  archived.sort((a, b) => b.dateIso.localeCompare(a.dateIso));

  return { upcoming, archived };
}

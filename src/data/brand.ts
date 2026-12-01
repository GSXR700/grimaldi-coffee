export const BRAND = {
  name: "Cafè Grimaldi",
  legalEntity: "GRIMALDI 2.0 S.R.L.",
  vatNumber: "02725550467",
  euVat: "IT02725550467",
  rea: "LU 266392",
  foundedYear: 1925,
  address: {
    street: "Viale Enrico Morin, 1",
    postalCode: "55045",
    city: "Marina di Pietrasanta",
    province: "LU",
    country: "Italia",
    full: "Viale Enrico Morin, 1 – 55045 Marina di Pietrasanta (LU), Italia",
  },
  coordinates: {
    lat: 43.9306,
    lng: 10.2036,
  },
  contact: {
    phoneDisplay: "+39 0584 153 0104",
    phoneHref: "tel:+3905841530104",
    whatsappDisplay: "+39 376 271 8634",
    whatsappHref: "https://wa.me/393762718634",
    email: "info@cafegrimaldi.com",
    emailHref: "mailto:info@cafegrimaldi.com",
    instagramHandle: "@caffe_grimaldi",
    instagramHref: "https://www.instagram.com/caffe_grimaldi/",
  },
  hours: {
    days: "Lun–Dom",
    lunch: "11:00–15:30",
    dinner: "18:00–01:00",
    full: "Lun–Dom 11:00–15:30 | 18:00–01:00",
  },
  analytics: {
    ga4MeasurementId: "G-DM2FS9P2QH",
  },
  assets: {
    logoHorizontalDark: "/images/brand/logo-oriz-black.webp",
    logoVerticalWhite: "/images/brand/logo-vert-white.webp",
    faviconEmblem: "/images/brand/logo-wine-favicon.webp",
    fallbackDish: "/images/fallback-dish.webp",
    heroDaylight: "/images/hero/hero-daylight.webp",
    heroEvening: "/images/hero/hero-evening.webp",
    pizzeriaPhoto: "/images/hero/pizzeria.webp",
    cocktailPhoto: "/images/hero/cocktail.webp",
    champagneEventPhoto: "/images/events/pizza-champagne-2026-winter.webp",
    versiliaHeritagePhoto: "/images/hero/versilia-heritage.webp",
  },
  siteUrl: "https://www.cafegrimaldi.com",
} as const;

export type DiningZoneId = "sala" | "cocktail_bar";

export interface DiningZone {
  id: DiningZoneId;
  officialName: string;
  capacityPerSlot: number;
}

export const DINING_ZONES: readonly DiningZone[] = [
  {
    id: "sala",
    officialName: "Sala Cucina Conviviale e Pizzeria Napoletana",
    capacityPerSlot: 28,
  },
  {
    id: "cocktail_bar",
    officialName: "Cocktail Bar Cucina Conviviale e Pizzeria Napoletana",
    capacityPerSlot: 18,
  },
] as const;

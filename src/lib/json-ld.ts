import { BRAND } from "@/data/brand";

export function buildRestaurantJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "BarOrPub"],
    "@id": `${BRAND.siteUrl}/#restaurant`,
    name: BRAND.name,
    legalName: BRAND.legalEntity,
    url: BRAND.siteUrl,
    logo: `${BRAND.siteUrl}${BRAND.assets.faviconEmblem}`,
    image: [
      `${BRAND.siteUrl}${BRAND.assets.heroDaylight}`,
      `${BRAND.siteUrl}${BRAND.assets.pizzeriaPhoto}`,
      `${BRAND.siteUrl}${BRAND.assets.cocktailPhoto}`,
    ],
    description:
      "Dal 1925 un punto di riferimento a Marina di Pietrasanta. Bistrot contemporaneo, Pizzeria Napoletana e Cocktail Bar nel cuore della Versilia.",
    foundingDate: "1925",
    telephone: BRAND.contact.phoneDisplay,
    email: BRAND.contact.email,
    priceRange: "€€-€€€",
    servesCuisine: [
      "Italian",
      "Neapolitan Pizza",
      "Tuscan Bistrot",
      "Mediterranean",
      "Cocktails",
    ],
    acceptsReservations: "True",
    address: {
      "@type": "PostalAddress",
      streetAddress: BRAND.address.street,
      addressLocality: BRAND.address.city,
      addressRegion: "Toscana",
      postalCode: BRAND.address.postalCode,
      addressCountry: "IT",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BRAND.coordinates.lat,
      longitude: BRAND.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "11:00",
        closes: "15:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "18:00",
        closes: "01:00",
      },
    ],
    sameAs: [BRAND.contact.instagramHref],
    hasMenu: `${BRAND.siteUrl}/#menu`,
  };
}

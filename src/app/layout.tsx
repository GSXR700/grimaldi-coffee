import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/data/brand";
import { DEFAULT_LOCALE, isSupportedLocale, type LocaleCode } from "@/i18n";
import { buildRestaurantJsonLd } from "@/lib/json-ld";
import { AppProviders } from "@/components/providers/AppProviders";
import { SplashScreen } from "@/components/layout/SplashScreen";
import { TopNavBar } from "@/components/layout/TopNavBar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";
import { ReservationModal } from "@/components/booking/ReservationModal";
import { LanguageSelectorModal } from "@/components/i18n/LanguageSelectorModal";
import { CookieConsentBanner } from "@/components/legal/CookieConsentBanner";
import { ConsentGatedGA4 } from "@/components/legal/ConsentGatedGA4";

const fontSerif = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
  display: "swap",
});

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  title: {
    default: "Cafè Grimaldi · Dal 1925 Bistrot, Pizzeria Napoletana & Cocktail Bar",
    template: "%s · Cafè Grimaldi",
  },
  description:
    "Dal 1925, un punto di riferimento a Marina di Pietrasanta. Bistrot contemporaneo, Pizzeria Napoletana e Cocktail Bar nel cuore della Versilia. Aperti tutti i giorni 11:00–15:30 | 18:00–01:00.",
  icons: {
    icon: BRAND.assets.faviconEmblem,
    apple: BRAND.assets.faviconEmblem,
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: BRAND.siteUrl,
    siteName: BRAND.name,
    title: "Cafè Grimaldi · Dal 1925 a Marina di Pietrasanta",
    description:
      "Bistrot, Pizzeria Napoletana & Cocktail Bar su Viale Enrico Morin, 1 – Marina di Pietrasanta (LU).",
    images: [
      {
        url: BRAND.assets.heroDaylight,
        width: 1200,
        height: 630,
        alt: BRAND.name,
      },
    ],
  },
  alternates: {
    canonical: BRAND.siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBF8F6" },
    { media: "(prefers-color-scheme: dark)", color: "#161012" },
  ],
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const rawLocale = cookieStore.get("locale")?.value;
  const initialLocale: LocaleCode = isSupportedLocale(rawLocale)
    ? rawLocale
    : DEFAULT_LOCALE;

  const jsonLdString = JSON.stringify(buildRestaurantJsonLd()).replace(
    /</g,
    "\\u003c"
  );

  return (
    <html
      lang={initialLocale}
      data-atmosphere="daylight"
      className={`${fontSerif.variable} ${fontSans.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh antialiased">
        <script
          type="application/ld+json"
          // Static trusted schema.org Restaurant + BarOrPub JSON-LD (no user input)
          dangerouslySetInnerHTML={{ __html: jsonLdString }}
        />
        <AppProviders initialLocale={initialLocale}>
          <SplashScreen />
          <TopNavBar />
          <main>{children}</main>
          <Footer />
          <MobileBottomNav />
          <ReservationModal />
          <LanguageSelectorModal />
          <CookieConsentBanner />
          <ConsentGatedGA4 />
        </AppProviders>
      </body>
    </html>
  );
}

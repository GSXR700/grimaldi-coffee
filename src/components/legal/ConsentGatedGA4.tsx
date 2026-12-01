"use client";

import Script from "next/script";
import { BRAND } from "@/data/brand";
import { useApp } from "@/components/providers/AppProviders";

export function ConsentGatedGA4() {
  const { consent } = useApp();

  if (!consent.decided || !consent.statistics) {
    return null;
  }

  const gaId = BRAND.analytics.ga4MeasurementId;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="cg-ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}

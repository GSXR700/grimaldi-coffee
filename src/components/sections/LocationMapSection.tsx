"use client";

import { useEffect } from "react";
import type maplibregl from "maplibre-gl";
import { BRAND } from "@/data/brand";
import { useApp } from "@/components/providers/AppProviders";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";
import { Map, MapControls, useMap } from "@/components/ui/mapcn";

const RESTAURANT_VIEWPORT = {
  longitude: BRAND.coordinates.lng,
  latitude: BRAND.coordinates.lat,
  zoom: 15.5,
} as const;

function RestaurantMarker() {
  const { map } = useMap();
  const { extra } = useApp();

  useEffect(() => {
    if (!map) return;
    let active = true;
    let marker: maplibregl.Marker | null = null;

    async function mountMarker() {
      const ml = (await import("maplibre-gl")).default;
      if (!active || !map) return;

      // Custom Wine #6E1E32 pulsing M3 marker
      const root = document.createElement("button");
      root.type = "button";
      root.setAttribute("aria-label", `${BRAND.name} — ${BRAND.address.full}`);
      root.className =
        "group relative flex h-11 w-11 cursor-pointer items-center justify-center border-0 bg-transparent p-0 focus:outline-none";

      const pulseRing = document.createElement("span");
      pulseRing.className =
        "cg-marker-pulse pointer-events-none absolute h-9 w-9 rounded-full bg-[#6E1E32]/45";

      const pin = document.createElement("span");
      pin.className =
        "relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#6E1E32] text-white shadow-[0_8px_20px_rgba(110,30,50,0.45)] transition-transform duration-200 group-hover:scale-110";

      const innerDot = document.createElement("span");
      innerDot.className = "h-2.5 w-2.5 rounded-full bg-[#F7F1EE]";
      pin.appendChild(innerDot);

      root.appendChild(pulseRing);
      root.appendChild(pin);

      // Safe DOM-built localized popup card (zero innerHTML)
      const popupCard = document.createElement("div");
      popupCard.className = "min-w-[210px] space-y-2 pr-3";

      const titleEl = document.createElement("p");
      titleEl.className =
        "font-serif-editorial text-base font-medium text-[var(--cg-on-surface)]";
      titleEl.textContent = BRAND.name;

      const addrEl = document.createElement("p");
      addrEl.className = "text-xs leading-snug text-[var(--cg-on-surface-muted)]";
      addrEl.textContent = `${BRAND.address.street}, ${BRAND.address.city}`;

      const hoursEl = document.createElement("p");
      hoursEl.className =
        "text-[11px] font-medium text-[var(--cg-primary)] tabular-nums";
      hoursEl.textContent = `${extra.hoursDays} · ${BRAND.hours.lunch} | ${BRAND.hours.dinner}`;

      const linksRow = document.createElement("div");
      linksRow.className = "flex flex-wrap gap-2 pt-1";

      const gMapsLink = document.createElement("a");
      gMapsLink.href = `https://www.google.com/maps/search/?api=1&query=${BRAND.coordinates.lat},${BRAND.coordinates.lng}`;
      gMapsLink.target = "_blank";
      gMapsLink.rel = "noopener noreferrer";
      gMapsLink.className =
        "inline-flex items-center rounded-full bg-[#6E1E32] px-3 py-1 text-[11px] font-medium text-white no-underline hover:bg-[#581627]";
      gMapsLink.textContent = extra.map.openInGoogleMaps;

      const aMapsLink = document.createElement("a");
      aMapsLink.href = `https://maps.apple.com/?ll=${BRAND.coordinates.lat},${BRAND.coordinates.lng}&q=${encodeURIComponent(BRAND.name)}`;
      aMapsLink.target = "_blank";
      aMapsLink.rel = "noopener noreferrer";
      aMapsLink.className =
        "inline-flex items-center rounded-full border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-low)] px-3 py-1 text-[11px] font-medium text-[var(--cg-on-surface)] no-underline hover:bg-[var(--cg-surface-container)]";
      aMapsLink.textContent = extra.map.openInAppleMaps;

      linksRow.appendChild(gMapsLink);
      linksRow.appendChild(aMapsLink);

      popupCard.appendChild(titleEl);
      popupCard.appendChild(addrEl);
      popupCard.appendChild(hoursEl);
      popupCard.appendChild(linksRow);

      const popup = new ml.Popup({
        offset: 22,
        closeButton: true,
        maxWidth: "280px",
      }).setDOMContent(popupCard);

      marker = new ml.Marker({ element: root, anchor: "center" })
        .setLngLat([BRAND.coordinates.lng, BRAND.coordinates.lat])
        .setPopup(popup)
        .addTo(map);
    }

    mountMarker();

    return () => {
      active = false;
      if (marker) {
        marker.remove();
        marker = null;
      }
    };
  }, [map, extra.hoursDays, extra.map.openInAppleMaps, extra.map.openInGoogleMaps]);

  return null;
}

export function LocationMapSection() {
  const { atmosphere, dict, extra } = useApp();

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${BRAND.coordinates.lat},${BRAND.coordinates.lng}`;
  const appleMapsUrl = `https://maps.apple.com/?ll=${BRAND.coordinates.lat},${BRAND.coordinates.lng}&q=${encodeURIComponent(BRAND.name)}`;

  return (
    <section
      id="location"
      className="border-t border-[var(--cg-outline)] bg-[var(--cg-surface-low)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Contact Details Card */}
          <div className="flex flex-col justify-between rounded-[28px] border border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] p-7 sm:p-9 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] px-3.5 py-1 text-xs font-medium text-[var(--cg-primary)]">
                <AnimatedIcon name="location" size={14} />
                <span>{dict.location.label}</span>
              </span>
              <h2 className="mt-4 font-serif-editorial text-3xl sm:text-4xl">
                {dict.location.title}
              </h2>

              <dl className="mt-8 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--cg-primary-container)] text-[var(--cg-on-primary-container)]">
                    <AnimatedIcon name="location" size={17} />
                  </div>
                  <div>
                    <dt className="text-xs text-[var(--cg-on-surface-muted)]">
                      {dict.location.addressLabel}
                    </dt>
                    <dd className="mt-0.5 font-medium">{BRAND.address.full}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--cg-secondary-container)] text-[var(--cg-on-secondary-container)]">
                    <AnimatedIcon name="clock" size={17} />
                  </div>
                  <div>
                    <dt className="text-xs text-[var(--cg-on-surface-muted)]">
                      {dict.location.hoursLabel}
                    </dt>
                    <dd className="mt-0.5 font-medium tabular-nums">
                      {extra.hoursDays} {BRAND.hours.lunch} | {BRAND.hours.dinner}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--cg-tertiary-container)] text-[var(--cg-on-tertiary-container)]">
                    <AnimatedIcon name="call" size={17} />
                  </div>
                  <div>
                    <dt className="text-xs text-[var(--cg-on-surface-muted)]">
                      {dict.location.phoneLabel}
                    </dt>
                    <dd className="mt-0.5 font-medium tabular-nums">
                      <a
                        href={BRAND.contact.phoneHref}
                        className="hover:text-[var(--cg-primary)]"
                      >
                        {BRAND.contact.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--cg-surface-low)] text-[var(--cg-on-surface)]">
                    <AnimatedIcon name="whatsapp" size={17} />
                  </div>
                  <div>
                    <dt className="text-xs text-[var(--cg-on-surface-muted)]">
                      {dict.location.whatsappLabel}
                    </dt>
                    <dd className="mt-0.5 font-medium tabular-nums">
                      <a
                        href={BRAND.contact.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[var(--cg-primary)]"
                      >
                        {BRAND.contact.whatsappDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--cg-primary)] px-5 py-3 text-sm font-medium text-[var(--cg-on-primary)] transition-colors hover:bg-[var(--cg-primary-hover)]"
              >
                <AnimatedIcon name="navigation" size={16} />
                <span>{extra.map.openInGoogleMaps}</span>
              </a>
              <a
                href={appleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-low)] px-5 py-3 text-sm font-medium hover:bg-[var(--cg-surface-container)]"
              >
                <AnimatedIcon name="compass" size={16} />
                <span>{extra.map.openInAppleMaps}</span>
              </a>
              <a
                href={BRAND.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-low)] px-5 py-3 text-sm font-medium hover:bg-[var(--cg-surface-container)]"
              >
                <AnimatedIcon name="whatsapp" size={16} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Keyless OpenFreeMap + mapcn Controls Interactive Versilia Map */}
          <Map
            defaultViewport={RESTAURANT_VIEWPORT}
            atmosphere={atmosphere}
            className="min-h-[380px] lg:col-span-7 lg:min-h-[480px]"
          >
            <RestaurantMarker />
            <MapControls
              position="bottom-right"
              showZoom
              showLocate
              showRecenter
            />
          </Map>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type maplibregl from "maplibre-gl";
import { AnimatePresence, motion } from "framer-motion";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";
import { useApp } from "@/components/providers/AppProviders";
import { cn } from "@/lib/cn";
import { useMap } from "./MapContext";

export interface MapControlsProps {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  showZoom?: boolean;
  showLocate?: boolean;
  showRecenter?: boolean;
  onLocate?: (coords: { longitude: number; latitude: number }) => void;
}

const POSITION_CLASSES: Record<
  NonNullable<MapControlsProps["position"]>,
  string
> = {
  "top-left": "top-4 left-4",
  "top-right": "top-4 right-4",
  "bottom-left": "bottom-10 left-4",
  "bottom-right": "bottom-10 right-4",
};

export function MapControls({
  position = "bottom-right",
  showZoom = true,
  showLocate = false,
  showRecenter = true,
  onLocate,
}: MapControlsProps) {
  const { map, zoomBy, flyTo, recenter } = useMap();
  const { extra } = useApp();
  const [locating, setLocating] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const userMarkerRef = useRef<maplibregl.Marker | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (userMarkerRef.current) {
        userMarkerRef.current.remove();
        userMarkerRef.current = null;
      }
    };
  }, []);

  const handleLocate = useCallback(() => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      showToast(extra.map.locationUnavailable);
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const longitude = pos.coords.longitude;
        const latitude = pos.coords.latitude;
        setLocating(false);

        flyTo({ longitude, latitude, zoom: 15.5 });
        onLocate?.({ longitude, latitude });

        if (map) {
          try {
            const ml = (await import("maplibre-gl")).default;
            if (userMarkerRef.current) {
              userMarkerRef.current.remove();
            }

            const dotRoot = document.createElement("div");
            dotRoot.className = "relative flex h-6 w-6 items-center justify-center";

            const pulse = document.createElement("span");
            pulse.className =
              "cg-marker-pulse absolute inset-0 rounded-full bg-[#2A4B43]/45";

            const core = document.createElement("span");
            core.className =
              "relative h-3.5 w-3.5 rounded-full border-2 border-white bg-[#2A4B43] shadow-md";

            dotRoot.appendChild(pulse);
            dotRoot.appendChild(core);

            userMarkerRef.current = new ml.Marker({
              element: dotRoot,
              anchor: "center",
            })
              .setLngLat([longitude, latitude])
              .addTo(map);
          } catch {
            // Marker placement is progressive enhancement
          }
        }
      },
      (err) => {
        setLocating(false);
        if (err.code === err.PERMISSION_DENIED) {
          showToast(extra.map.locationDenied);
        } else {
          showToast(extra.map.locationUnavailable);
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
    );
  }, [
    extra.map.locationDenied,
    extra.map.locationUnavailable,
    flyTo,
    map,
    onLocate,
    showToast,
  ]);

  return (
    <>
      <div
        className={cn(
          "pointer-events-auto absolute z-20 flex flex-col gap-2",
          POSITION_CLASSES[position]
        )}
      >
        {showZoom && (
          <div className="glass-surface flex flex-col overflow-hidden rounded-2xl shadow-[var(--cg-shadow-soft)]">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => zoomBy(1)}
              aria-label={extra.map.zoomIn}
              title={extra.map.zoomIn}
              className="flex h-11 w-11 items-center justify-center text-[var(--cg-on-surface)] transition-colors hover:bg-[var(--cg-surface-container)]"
            >
              <AnimatedIcon name="plus" size={18} />
            </motion.button>
            <div className="h-px bg-[var(--cg-outline)]" />
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => zoomBy(-1)}
              aria-label={extra.map.zoomOut}
              title={extra.map.zoomOut}
              className="flex h-11 w-11 items-center justify-center text-[var(--cg-on-surface)] transition-colors hover:bg-[var(--cg-surface-container)]"
            >
              <AnimatedIcon name="minus" size={18} />
            </motion.button>
          </div>
        )}

        {(showLocate || showRecenter) && (
          <div className="glass-surface flex flex-col overflow-hidden rounded-2xl shadow-[var(--cg-shadow-soft)]">
            {showLocate && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={handleLocate}
                disabled={locating}
                aria-label={locating ? extra.map.locating : extra.map.locateMe}
                title={locating ? extra.map.locating : extra.map.locateMe}
                className={cn(
                  "flex h-11 w-11 items-center justify-center transition-colors hover:bg-[var(--cg-surface-container)]",
                  locating
                    ? "animate-pulse text-[var(--cg-primary)]"
                    : "text-[var(--cg-on-surface)]"
                )}
              >
                <AnimatedIcon name="locate" size={18} active={locating} />
              </motion.button>
            )}
            {showLocate && showRecenter && (
              <div className="h-px bg-[var(--cg-outline)]" />
            )}
            {showRecenter && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={recenter}
                aria-label={extra.map.recenterRestaurant}
                title={extra.map.recenterRestaurant}
                className="flex h-11 w-11 items-center justify-center text-[var(--cg-primary)] transition-colors hover:bg-[var(--cg-surface-container)]"
              >
                <AnimatedIcon name="recenter" size={18} />
              </motion.button>
            )}
          </div>
        )}
      </div>

      {/* Localized M3 Geolocation Snackbar */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="pointer-events-auto absolute top-4 left-4 right-4 z-30 mx-auto flex max-w-sm items-center justify-between gap-3 rounded-2xl border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-elevated)] px-4 py-3 text-xs font-medium text-[var(--cg-on-surface)] shadow-[var(--cg-shadow-elevated)]"
          >
            <div className="flex items-center gap-2.5">
              <AnimatedIcon
                name="alert"
                size={16}
                className="text-[var(--cg-primary)]"
              />
              <span>{toastMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              aria-label={extra.menuVisuals.close}
              className="rounded-full p-1 text-[var(--cg-on-surface-muted)] hover:bg-[var(--cg-surface-container)]"
            >
              <AnimatedIcon name="close" size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

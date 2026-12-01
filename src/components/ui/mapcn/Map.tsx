"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type maplibregl from "maplibre-gl";
import Skeleton from "react-loading-skeleton";
import { cn } from "@/lib/cn";
import {
  MapContext,
  type FlyToTarget,
  type MapContextValue,
  type MapViewport,
} from "./MapContext";

const OPENFREEMAP_POSITRON_STYLE =
  "https://tiles.openfreemap.org/styles/positron";

const NUMERIC_STYLE_PROPS = new Set([
  "symbol-sort-key",
  "fill-extrusion-height",
  "fill-extrusion-base",
  "line-width",
  "line-gap-width",
  "line-offset",
  "text-size",
  "text-max-width",
  "text-letter-spacing",
  "icon-size",
  "circle-radius",
  "circle-stroke-width",
]);

const NUMERIC_COMPARISON_OPS = new Set(["<", "<=", ">", ">="]);

function isGetExpr(expr: unknown): expr is ["get", string, ...unknown[]] {
  return Array.isArray(expr) && expr[0] === "get" && typeof expr[1] === "string";
}

function coalesceNumericExpr(expr: unknown): unknown {
  if (!Array.isArray(expr)) return expr;
  if (isGetExpr(expr)) {
    return ["coalesce", ["to-number", expr, 0], 0];
  }
  const op = expr[0];
  if (
    (op === "interpolate" || op === "interpolate-hcl" || op === "interpolate-lab") &&
    expr.length >= 4
  ) {
    return [op, expr[1], coalesceNumericExpr(expr[2]), ...expr.slice(3).map(sanitizeExpression)];
  }
  if (op === "step" && expr.length >= 3) {
    return [op, coalesceNumericExpr(expr[1]), ...expr.slice(2).map(sanitizeExpression)];
  }
  return expr.map(sanitizeExpression);
}

function sanitizeExpression(expr: unknown): unknown {
  if (!Array.isArray(expr) || expr.length === 0) return expr;
  const op = expr[0];

  // Guard numeric comparison filters like ["<=", ["get", "rank"], 2] against null values
  if (typeof op === "string" && NUMERIC_COMPARISON_OPS.has(op) && expr.length === 3) {
    const left = expr[1];
    const right = expr[2];
    if (isGetExpr(left) && typeof right === "number") {
      return [op, ["coalesce", ["to-number", left, 0], 0], right];
    }
    if (typeof left === "number" && isGetExpr(right)) {
      return [op, left, ["coalesce", ["to-number", right, 0], 0]];
    }
  }

  // Guard step / interpolate input expressions that read feature properties
  if (op === "step" && expr.length >= 3 && isGetExpr(expr[1])) {
    return [op, ["coalesce", ["to-number", expr[1], 0], 0], ...expr.slice(2).map(sanitizeExpression)];
  }
  if (
    (op === "interpolate" || op === "interpolate-hcl" || op === "interpolate-lab") &&
    expr.length >= 4 &&
    isGetExpr(expr[2])
  ) {
    return [
      op,
      expr[1],
      ["coalesce", ["to-number", expr[2], 0], 0],
      ...expr.slice(3).map(sanitizeExpression),
    ];
  }

  return expr.map(sanitizeExpression);
}

function sanitizeStyleSpec(
  style: maplibregl.StyleSpecification
): maplibregl.StyleSpecification {
  if (!Array.isArray(style.layers)) return style;
  return {
    ...style,
    layers: style.layers.map((layer) => {
      const next = { ...layer } as Record<string, unknown>;
      if (Array.isArray(next.filter)) {
        next.filter = sanitizeExpression(next.filter);
      }
      if (next.layout && typeof next.layout === "object") {
        const layout = { ...(next.layout as Record<string, unknown>) };
        for (const [key, val] of Object.entries(layout)) {
          if (NUMERIC_STYLE_PROPS.has(key) && Array.isArray(val)) {
            layout[key] = coalesceNumericExpr(val);
          }
        }
        next.layout = layout;
      }
      if (next.paint && typeof next.paint === "object") {
        const paint = { ...(next.paint as Record<string, unknown>) };
        for (const [key, val] of Object.entries(paint)) {
          if (NUMERIC_STYLE_PROPS.has(key) && Array.isArray(val)) {
            paint[key] = coalesceNumericExpr(val);
          }
        }
        next.paint = paint;
      }
      return next as maplibregl.LayerSpecification;
    }),
  };
}

async function loadSanitizedStyle(): Promise<string | maplibregl.StyleSpecification> {
  try {
    const res = await fetch(OPENFREEMAP_POSITRON_STYLE);
    if (!res.ok) return OPENFREEMAP_POSITRON_STYLE;
    const raw = (await res.json()) as maplibregl.StyleSpecification;
    return sanitizeStyleSpec(raw);
  } catch {
    return OPENFREEMAP_POSITRON_STYLE;
  }
}

function safeFinite(value: number | null | undefined, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

export interface MapProps {
  defaultViewport: MapViewport;
  atmosphere?: "daylight" | "evening";
  className?: string;
  scrollZoom?: boolean;
  onMapReady?: (map: maplibregl.Map) => void;
  children?: React.ReactNode;
}

export function Map({
  defaultViewport,
  atmosphere = "daylight",
  className,
  scrollZoom = false,
  onMapReady,
  children,
}: MapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const targetZoomRef = useRef<number>(defaultViewport.zoom);
  const onMapReadyRef = useRef(onMapReady);
  onMapReadyRef.current = onMapReady;

  const [mapInstance, setMapInstance] = useState<maplibregl.Map | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const initialLng = safeFinite(defaultViewport.longitude, 10.2036);
  const initialLat = safeFinite(defaultViewport.latitude, 43.9306);
  const initialZoom = safeFinite(defaultViewport.zoom, 15.5);

  useEffect(() => {
    let active = true;
    let instance: maplibregl.Map | null = null;
    const fallbackTimer = window.setTimeout(() => {
      if (active) setIsLoaded(true);
    }, 4500);

    async function mountMap() {
      if (!containerRef.current) return;
      try {
        const [mlModule, sanitizedStyle] = await Promise.all([
          import("maplibre-gl"),
          loadSanitizedStyle(),
        ]);
        const ml = mlModule.default;
        if (!active || !containerRef.current) return;

        instance = new ml.Map({
          container: containerRef.current,
          style: sanitizedStyle,
          center: [initialLng, initialLat],
          zoom: initialZoom,
          pitch: 0,
          bearing: 0,
          minZoom: 3,
          maxZoom: 19,
          scrollZoom,
          attributionControl: { compact: true },
        });

        targetZoomRef.current = initialZoom;

        instance.on("zoomend", () => {
          if (instance) {
            targetZoomRef.current = instance.getZoom();
          }
        });

        instance.on("load", () => {
          if (!active || !instance) return;
          setIsLoaded(true);
          onMapReadyRef.current?.(instance);
        });

        mapRef.current = instance;
        setMapInstance(instance);
      } catch {
        if (active) setIsLoaded(true);
      }
    }

    mountMap();

    return () => {
      active = false;
      window.clearTimeout(fallbackTimer);
      if (instance) {
        instance.remove();
        instance = null;
      }
      mapRef.current = null;
      setMapInstance(null);
      setIsLoaded(false);
    };
  }, [initialLng, initialLat, initialZoom, scrollZoom]);

  const zoomBy = useCallback((delta: number) => {
    const map = mapRef.current;
    if (!map) return;
    const current = safeFinite(
      map.isZooming() ? targetZoomRef.current : map.getZoom(),
      initialZoom
    );
    const nextZoom = Math.max(
      3,
      Math.min(19, Math.round((current + safeFinite(delta, 0)) * 10) / 10)
    );
    targetZoomRef.current = nextZoom;
    map.easeTo({ zoom: nextZoom, pitch: 0, bearing: 0, duration: 260, essential: true });
  }, [initialZoom]);

  const flyTo = useCallback((target: FlyToTarget) => {
    const map = mapRef.current;
    if (!map) return;
    const lng = safeFinite(target.longitude, initialLng);
    const lat = safeFinite(target.latitude, initialLat);
    const nextZoom = safeFinite(target.zoom, Math.max(safeFinite(map.getZoom(), initialZoom), 15.5));
    targetZoomRef.current = nextZoom;
    map.flyTo({
      center: [lng, lat],
      zoom: nextZoom,
      pitch: 0,
      bearing: 0,
      duration: 900,
      essential: true,
    });
  }, [initialLat, initialLng, initialZoom]);

  const recenter = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;
    targetZoomRef.current = initialZoom;
    map.flyTo({
      center: [initialLng, initialLat],
      zoom: initialZoom,
      pitch: 0,
      bearing: 0,
      duration: 850,
      essential: true,
    });
  }, [initialLat, initialLng, initialZoom]);

  const contextValue = useMemo<MapContextValue>(
    () => ({
      map: mapInstance,
      isLoaded,
      defaultViewport: {
        longitude: initialLng,
        latitude: initialLat,
        zoom: initialZoom,
      },
      zoomBy,
      flyTo,
      recenter,
    }),
    [mapInstance, isLoaded, initialLng, initialLat, initialZoom, zoomBy, flyTo, recenter]
  );

  return (
    <MapContext.Provider value={contextValue}>
      <div
        className={cn(
          "relative overflow-hidden rounded-[28px] border border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)]",
          atmosphere === "evening" ? "cg-map-evening" : "cg-map-daylight",
          className
        )}
      >
        {!isLoaded && (
          <div className="pointer-events-none absolute inset-0 z-20 p-4">
            <Skeleton height="100%" borderRadius={22} />
          </div>
        )}
        <div
          ref={containerRef}
          className="h-full w-full min-h-[380px] lg:min-h-[480px]"
        />
        <div className="pointer-events-none absolute inset-0 z-10">
          {children}
        </div>
      </div>
    </MapContext.Provider>
  );
}

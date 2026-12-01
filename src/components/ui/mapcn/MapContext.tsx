"use client";

import { createContext, useContext } from "react";
import type maplibregl from "maplibre-gl";

export interface MapViewport {
  longitude: number;
  latitude: number;
  zoom: number;
}

export interface FlyToTarget {
  longitude: number;
  latitude: number;
  zoom?: number;
}

export interface MapContextValue {
  map: maplibregl.Map | null;
  isLoaded: boolean;
  defaultViewport: MapViewport;
  zoomBy: (delta: number) => void;
  flyTo: (target: FlyToTarget) => void;
  recenter: () => void;
}

export const MapContext = createContext<MapContextValue | null>(null);

export function useMap(): MapContextValue {
  const ctx = useContext(MapContext);
  if (!ctx) {
    throw new Error("useMap must be used within a <Map> component");
  }
  return ctx;
}

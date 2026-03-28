"use client";

import MapLibreGL, { type PopupOptions, type MarkerOptions } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { X, Minus, Plus, Locate, Maximize, Loader2 } from "lucide-react";
import { cn } from "../../lib/utils";

type MapContextValue = { map: MapLibreGL.Map | null; isLoaded: boolean };
const MapContext = createContext<MapContextValue | null>(null);

function useMap() {
  const context = useContext(MapContext);
  if (!context) throw new Error("useMap must be used within a Map component");
  return context;
}

const defaultStyles = {
  dark: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
  light: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
};

type MapProps = {
  children?: ReactNode;
  theme?: "dark" | "light";
  styles?: { light?: string; dark?: string };
} & Omit<MapLibreGL.MapOptions, "container" | "style">;

function Map({ children, theme = "dark", styles, ...props }: MapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreGL.Map | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isStyleLoaded, setIsStyleLoaded] = useState(false);

  const mapStyles = useMemo(() => ({
    dark: styles?.dark ?? defaultStyles.dark,
    light: styles?.light ?? defaultStyles.light,
  }), [styles]);

  useEffect(() => { setIsMounted(true); }, []);

  useEffect(() => {
    if (!isMounted || !containerRef.current) return;
    const mapStyle = theme === "dark" ? mapStyles.dark : mapStyles.light;
    const mapInstance = new MapLibreGL.Map({
      container: containerRef.current,
      style: mapStyle,
      renderWorldCopies: false,
      attributionControl: { compact: true },
      ...props,
    });
    mapInstance.on("load", () => setIsLoaded(true));
    mapInstance.on("styledata", () => setIsStyleLoaded(true));
    mapRef.current = mapInstance;
    return () => { mapInstance.remove(); mapRef.current = null; };
  }, [isMounted]);

  return (
    <MapContext.Provider value={{ map: mapRef.current, isLoaded: isMounted && isLoaded && isStyleLoaded }}>
      <div ref={containerRef} className="relative w-full h-full">
        {(!isMounted || !isLoaded || !isStyleLoaded) && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex gap-1">
              <span className="size-1.5 rounded-full bg-white/40 animate-pulse" />
              <span className="size-1.5 rounded-full bg-white/40 animate-pulse [animation-delay:150ms]" />
              <span className="size-1.5 rounded-full bg-white/40 animate-pulse [animation-delay:300ms]" />
            </div>
          </div>
        )}
        {isMounted && children}
      </div>
    </MapContext.Provider>
  );
}

type MapMarkerProps = {
  longitude: number;
  latitude: number;
  children: ReactNode;
  onClick?: (e: MouseEvent) => void;
} & Omit<MarkerOptions, "element">;

function MapMarker({ longitude, latitude, children, onClick, ...markerOptions }: MapMarkerProps) {
  const { map, isLoaded } = useMap();
  const markerRef = useRef<MapLibreGL.Marker | null>(null);
  const markerElementRef = useRef<HTMLDivElement | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!isLoaded || !map) return;
    const container = document.createElement("div");
    markerElementRef.current = container;
    const marker = new MapLibreGL.Marker({ ...markerOptions, element: container })
      .setLngLat([longitude, latitude])
      .addTo(map);
    markerRef.current = marker;
    if (onClick) container.addEventListener("click", onClick);
    setIsReady(true);
    return () => {
      if (onClick) container.removeEventListener("click", onClick);
      marker.remove();
      markerRef.current = null;
      markerElementRef.current = null;
      setIsReady(false);
    };
  }, [map, isLoaded]);

  if (!isReady || !markerElementRef.current) return null;
  return createPortal(
    <div className="relative cursor-pointer">{children}</div>,
    markerElementRef.current
  );
}

function MapControls({ position = "bottom-right" }: { position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" }) {
  const { map, isLoaded } = useMap();
  const posClasses = {
    "top-left": "top-2 left-2",
    "top-right": "top-2 right-2",
    "bottom-left": "bottom-2 left-2",
    "bottom-right": "bottom-10 right-2",
  };
  if (!isLoaded) return null;
  return (
    <div className={cn("absolute z-10 flex flex-col gap-1.5", posClasses[position])}>
      <div className="flex flex-col rounded-md border border-white/10 bg-black/80 shadow-sm overflow-hidden">
        <button onClick={() => map?.zoomTo((map.getZoom()) + 1, { duration: 300 })} className="flex items-center justify-center size-8 hover:bg-white/10 transition-colors" aria-label="Zoom in">
          <Plus className="size-4 text-white" />
        </button>
        <div className="h-px bg-white/10" />
        <button onClick={() => map?.zoomTo((map.getZoom()) - 1, { duration: 300 })} className="flex items-center justify-center size-8 hover:bg-white/10 transition-colors" aria-label="Zoom out">
          <Minus className="size-4 text-white" />
        </button>
      </div>
    </div>
  );
}

export { Map, MapMarker, MapControls, useMap };

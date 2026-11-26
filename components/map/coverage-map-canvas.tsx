"use client";

import { useEffect, useRef, useState } from "react";
import {
  AttributionControl,
  Map as MapLibreMap,
  NavigationControl,
  setWorkerUrl,
  type LayerSpecification
} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { CoverageCity } from "@/lib/types";
import { Icon } from "@/components/ui/icon";

const STYLE_URL = "https://tiles.openfreemap.org/styles/positron";
setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");

function supportsWebGl() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

function toFeatureCollection(points: CoverageCity[]) {
  return {
    type: "FeatureCollection" as const,
    features: points.map((point) => ({
      type: "Feature" as const,
      geometry: {
        type: "Point" as const,
        coordinates: [point.lng, point.lat]
      },
      properties: {
        code: point.code,
        name: point.shortName,
        homepass: point.homepass
      }
    }))
  };
}

function paintBrandStyle(map: MapLibreMap) {
  const layers = map.getStyle().layers ?? [];

  for (const layer of layers as LayerSpecification[]) {
    try {
      if (layer.id === "background") {
        map.setPaintProperty(layer.id, "background-color", "#f3f4f6");
      }
      if (layer.id === "water") {
        map.setPaintProperty(layer.id, "fill-color", "#F3F4F6");
      }
      if (layer.id === "waterway") {
        map.setPaintProperty(layer.id, "line-color", "#F3F4F6");
      }
      if (layer.id.startsWith("label_")) {
        map.setPaintProperty(layer.id, "text-color", "#5B6675");
        map.setPaintProperty(layer.id, "text-halo-color", "#F3F4F6");
      }
      if (layer.type === "line" && layer.id.includes("road")) {
        map.setPaintProperty(layer.id, "line-color", "#ffffff");
      }
    } catch {
      continue;
    }
  }
}

export default function CoverageMapCanvas({
  points,
  selected,
  onSelect
}: {
  points: CoverageCity[];
  selected: CoverageCity | null;
  onSelect: (cityCode: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const selectedCode = selected?.code ?? "__none__";

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!supportsWebGl()) {
      const failTimer = window.setTimeout(() => setFailed(true), 0);
      return () => window.clearTimeout(failTimer);
    }

    const timer = window.setTimeout(() => {
      if (!mapRef.current?.loaded()) setFailed(true);
    }, 14000);

    let map: MapLibreMap;

    try {
      map = new MapLibreMap({
        container,
        style: STYLE_URL,
        center: [118, -2.4],
        zoom: 4.15,
        minZoom: 3,
        maxZoom: 12,
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
        scrollZoom: false,
        attributionControl: false,
        fadeDuration: 160
      });
    } catch {
      const failTimer = window.setTimeout(() => setFailed(true), 0);
      return () => {
        window.clearTimeout(timer);
        window.clearTimeout(failTimer);
      };
    }

    mapRef.current = map;
    map.addControl(
      new AttributionControl({ compact: true })
    );
    map.addControl(new NavigationControl({ showCompass: false }), "bottom-right");

    map.on("load", () => {
      window.clearTimeout(timer);
      paintBrandStyle(map);
      setReady(true);
      setFailed(false);

      const data = toFeatureCollection(points);

      map.addSource("coverage-points", {
        type: "geojson",
        data
      });

      map.addLayer({
        id: "coverage-glow",
        type: "circle",
        source: "coverage-points",
        paint: {
          "circle-color": "#1BABE2",
          "circle-radius": [
            "interpolate",
            ["linear"],
            ["get", "homepass"],
            0,
            8,
            250000,
            34
          ],
          "circle-blur": 1.5,
          "circle-opacity": 0.2
        }
      });

      map.addLayer({
        id: "coverage-core",
        type: "circle",
        source: "coverage-points",
        paint: {
          "circle-color": "#FFCC03",
          "circle-radius": [
            "interpolate",
            ["linear"],
            ["get", "homepass"],
            0,
            3,
            250000,
            7
          ],
          "circle-stroke-color": "#0F2740",
          "circle-stroke-width": 1,
          "circle-stroke-opacity": 0.55,
          "circle-opacity": 0.95
        }
      });

      map.addLayer({
        id: "coverage-selected",
        type: "circle",
        source: "coverage-points",
        filter: ["==", ["get", "code"], "__none__"],
        paint: {
          "circle-color": "#0F2740",
          "circle-radius": [
            "interpolate",
            ["linear"],
            ["get", "homepass"],
            0,
            7,
            250000,
            13
          ],
          "circle-stroke-color": "#FFCC03",
          "circle-stroke-width": 3,
          "circle-opacity": 1
        }
      });

      map.fitBounds(
        [
          [94.8, -11.2],
          [141.2, 6.2]
        ],
        { padding: 34, duration: 0 }
      );
    });

    map.on("click", "coverage-core", (event) => {
      const code = event.features?.[0]?.properties?.code;
      if (typeof code === "string") onSelect(code);
    });

    map.on("click", "coverage-selected", (event) => {
      const code = event.features?.[0]?.properties?.code;
      if (typeof code === "string") onSelect(code);
    });

    map.on("mouseenter", "coverage-core", () => {
      map.getCanvas().style.cursor = "pointer";
    });

    map.on("mouseleave", "coverage-core", () => {
      map.getCanvas().style.cursor = "";
    });

    return () => {
      window.clearTimeout(timer);
      map.remove();
      mapRef.current = null;
    };
  }, [points, onSelect]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;

    if (!map.getLayer("coverage-selected")) return;

    map.setFilter("coverage-selected", ["==", ["get", "code"], selectedCode]);

    if (selected) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      map.flyTo({
        center: [selected.lng, selected.lat],
        zoom: Math.max(map.getZoom(), 6.7),
        duration: reduce ? 0 : 1100,
        essential: true
      });
    }
  }, [ready, selected, selectedCode]);

  function resetView() {
    mapRef.current?.fitBounds(
      [
        [94.8, -11.2],
        [141.2, 6.2]
      ],
      { padding: 34, duration: 900 }
    );
  }

  return (
    <div
      className="relative h-full min-h-[26rem] sm:min-h-[32rem] w-full overflow-hidden rounded-[1.75rem] bg-brand-mist"
      role="region"
      aria-label="Peta jangkauan layanan Yellow Fiber"
      aria-busy={!ready}
    >
      <div ref={containerRef} className="h-full min-h-[26rem] sm:min-h-[32rem] w-full" />

      {!ready && !failed ? (
        <div className="absolute inset-0 grid place-items-center bg-brand-mist">
          <div className="text-center">
            <span className="mx-auto block size-10 animate-spin rounded-full border-2 border-brand-navy/15 border-t-brand-cyan" />
            <p className="mt-3 text-xs font-medium text-brand-slate">Memuat peta jangkauan...</p>
          </div>
        </div>
      ) : null}

      {failed ? (
        <div className="absolute inset-0 grid place-items-center bg-white p-8 text-center">
          <div className="max-w-sm">
            <Icon name="map-pin" className="mx-auto size-7 text-brand-blue-strong" />
            <p className="mt-4 text-sm font-medium text-brand-navy">Peta belum bisa dimuat.</p>
            <p className="mt-2 text-xs leading-5 text-brand-slate">
              Pilih kota melalui panel pencarian untuk melihat detail area. Anda juga dapat mencoba
              memuat ulang halaman.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 min-h-10 rounded-full bg-brand-yellow px-4 text-xs font-medium text-brand-navy transition-colors hover:brightness-95"
            >
              Muat ulang
            </button>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={resetView}
        className="absolute left-3 top-3 z-10 inline-flex min-h-9 items-center gap-2 rounded-full border border-brand-navy/10 bg-white/95 px-3 text-[0.68rem] font-medium text-brand-navy shadow-xs backdrop-blur"
      >
        <Icon name="locate" className="size-3.5" />
        Seluruh Indonesia
      </button>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-linear-to-b from-white/30 to-transparent" />
    </div>
  );
}

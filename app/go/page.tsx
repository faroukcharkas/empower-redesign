"use client";

import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { BottomSheet } from "react-spring-bottom-sheet";
import "react-spring-bottom-sheet/dist/style.css";

mapboxgl.accessToken =
  "pk.eyJ1IjoiZmFyb3VrY2hhcmthcyIsImEiOiJjbTd4djl1ZHAwMHdzMmlwdTRmYjA5NTdmIn0.wZphJvnRokZDdo2pVCT39A";

export default function Go() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (map.current || !mapContainer.current) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [-74.5, 40],
      zoom: 13,
    });

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { longitude, latitude } = position.coords;
        map.current?.setCenter([longitude, latitude]);
      },
      () => {
        // Fall back to default center if geolocation is denied
      }
    );

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, []);

  return (
    <div className="w-full h-full relative">
      <div ref={mapContainer} className="w-full h-full" />
      <BottomSheet
        open
        blocking={false}
        defaultSnap={({ maxHeight }) => maxHeight * 0.1}
        snapPoints={({ maxHeight }) => [
          maxHeight * 0.1,
          maxHeight * 0.5,
          maxHeight * 0.9,
        ]}
      >
        <div className="p-4">
          <input
            type="text"
            placeholder="Where to?"
            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </BottomSheet>
    </div>
  );
}

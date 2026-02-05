"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import {
  House,
  Briefcase,
  Plus,
  Clock,
  Pencil,
  ArrowRight,
  CarFront,
  type LucideIcon,
} from "lucide-react";

mapboxgl.accessToken =
  "pk.eyJ1IjoiZmFyb3VrY2hhcmthcyIsImEiOiJjbTd4djl1ZHAwMHdzMmlwdTRmYjA5NTdmIn0.wZphJvnRokZDdo2pVCT39A";

const searchHistory = [
  { name: "Los Angeles International Airport", address: "1 World Way, Los Angeles, CA 90045" },
  { name: "The Grove", address: "189 The Grove Dr, Los Angeles, CA 90036" },
  { name: "Santa Monica Pier", address: "200 Santa Monica Pier, Santa Monica, CA 90401" },
  { name: "Crypto.com Arena", address: "1111 S Figueroa St, Los Angeles, CA 90015" },
  { name: "Griffith Observatory", address: "2800 E Observatory Rd, Los Angeles, CA 90027" },
];

const rideOptions = [
  { name: "Standard", eta: "3 min", price: "$12.50" },
  { name: "Comfort", eta: "5 min", price: "$18.00" },
  { name: "XL", eta: "8 min", price: "$24.75" },
  { name: "Premium", eta: "6 min", price: "$32.00" },
];

function LocationRow({
  icon: Icon,
  iconClassName,
  name,
  address,
  onAdd,
  onEdit,
  onClick,
}: {
  icon: LucideIcon;
  iconClassName?: string;
  name: string;
  address?: string;
  onAdd?: () => void;
  onEdit?: () => void;
  onClick?: () => void;
}) {
  return (
    <div
      className="flex items-center gap-3 w-full rounded-lg px-2 py-2 hover:bg-muted cursor-pointer"
      onClick={onClick}
    >
      <Icon className={`shrink-0 ${iconClassName ?? "text-muted-foreground"}`} size={20} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{name}</p>
        {address && (
          <p className="text-xs text-muted-foreground truncate">{address}</p>
        )}
      </div>
      {!address && onAdd && (
        <button
          onClick={(e) => { e.stopPropagation(); onAdd(); }}
          className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground shrink-0"
        >
          <Plus size={16} />
          Add address
        </button>
      )}
      {address && onEdit && (
        <button
          onClick={(e) => { e.stopPropagation(); onEdit(); }}
          className="text-muted-foreground hover:text-foreground shrink-0"
        >
          <Pencil size={16} />
        </button>
      )}
    </div>
  );
}

type DrawerState = "collapsed" | "search" | "rides";

export default function Go() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [drawerState, setDrawerState] = useState<DrawerState>("collapsed");
  const [destination, setDestination] = useState("");
  const [panelHeight, setPanelHeight] = useState<number | undefined>(undefined);
  const [selectedRide, setSelectedRide] = useState(0);

  const measureAndSet = useCallback(() => {
    if (panelRef.current) {
      setPanelHeight(panelRef.current.scrollHeight);
    }
  }, []);

  useEffect(() => {
    requestAnimationFrame(measureAndSet);
  }, [drawerState, measureAndSet]);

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
      () => {}
    );

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, []);

  const handleSelectHistory = (name: string) => {
    setDestination(name);
  };

  const handleGo = () => {
    if (!destination) return;
    setDrawerState("rides");
  };

  const handleBackdropClick = () => {
    if (drawerState === "search") {
      setDrawerState("collapsed");
    } else if (drawerState === "rides") {
      setDrawerState("search");
    }
  };

  const expanded = drawerState !== "collapsed";

  return (
    <div className="w-full h-full relative">
      <div ref={mapContainer} className="w-full h-full" />

      {expanded && (
        <div
          className="absolute inset-0 z-10"
          onClick={handleBackdropClick}
        />
      )}

      <div
        ref={panelRef}
        className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl border-t border-x border-input z-20 overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] flex flex-col"
        style={{ height: drawerState === "search" ? "95%" : "fit-content" }}
      >
        <div ref={contentRef} className="p-4 pt-6 space-y-1 flex-1 overflow-y-auto">
          {drawerState === "collapsed" && (
            <>
              <div className="rounded-lg border border-border overflow-hidden">
                <div className="flex items-center bg-background px-4 py-3 gap-2">
                  <ArrowRight className="text-primary shrink-0" size={18} />
                  <input
                    type="text"
                    placeholder="Where to?"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    onFocus={() => setDrawerState("search")}
                    className="w-full bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                </div>
              </div>
              <div className="mt-3">
                <LocationRow
                  icon={House}
                  iconClassName="text-primary"
                  name="Go Home"
                  onAdd={() => {}}
                />
                <LocationRow
                  icon={Briefcase}
                  iconClassName="text-primary"
                  name="Go To Work"
                  onAdd={() => {}}
                />
              </div>
            </>
          )}

          {drawerState === "search" && (
            <>
              <div className="rounded-lg border border-border overflow-hidden">
                <input
                  type="text"
                  defaultValue="Current location"
                  className="w-full bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none border-b border-input"
                />
                <div className="flex items-center bg-background px-4 py-3 gap-2">
                  <ArrowRight className="text-primary shrink-0" size={18} />
                  <input
                    type="text"
                    placeholder="Where to?"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    autoFocus
                    className="w-full bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                </div>
              </div>
              <div className="mt-2">
                {searchHistory.map((item, i) => (
                  <LocationRow
                    key={i}
                    icon={Clock}
                    name={item.name}
                    address={item.address}
                    onClick={() => handleSelectHistory(item.name)}
                  />
                ))}
              </div>
            </>
          )}

          {drawerState === "rides" && (
            <>
              <p className="text-base font-semibold px-1">Choose a ride</p>
              <div className="mt-2">
                {rideOptions.map((ride, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedRide(i)}
                    className={`flex items-center gap-3 w-full rounded-lg px-2 py-3 text-left ${
                      selectedRide === i ? "bg-primary/10 border border-primary" : "hover:bg-muted"
                    }`}
                  >
                    <CarFront
                      className={selectedRide === i ? "text-primary shrink-0" : "text-muted-foreground shrink-0"}
                      size={24}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{ride.name}</p>
                      <p className="text-xs text-muted-foreground">{ride.eta}</p>
                    </div>
                    <p className="text-sm font-semibold shrink-0">{ride.price}</p>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {drawerState === "search" && (
          <div className="p-4 pt-0">
            <button
              onClick={handleGo}
              disabled={!destination}
              className="w-full rounded-lg bg-primary text-primary-foreground py-3 text-sm font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Go
            </button>
          </div>
        )}

        {drawerState === "rides" && (
          <div className="p-4 pt-0">
            <button className="w-full rounded-lg bg-primary text-primary-foreground py-3 text-sm font-semibold hover:opacity-90">
              Confirm {rideOptions[selectedRide].name} · {rideOptions[selectedRide].price}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

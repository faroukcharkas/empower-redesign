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
  Loader2,
  Star,
  Phone,
  MessageSquare,
  Navigation,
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

const mockDriver = {
  name: "Marcus J.",
  rating: 4.9,
  car: "Toyota Camry",
  color: "Silver",
  plate: "7ABC123",
  eta: "3 min",
  initials: "MJ",
};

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

function StarRating({
  rating,
  onRate,
}: {
  rating: number;
  onRate: (r: number) => void;
}) {
  return (
    <div className="flex gap-2 justify-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <button key={star} onClick={() => onRate(star)}>
          <Star
            size={32}
            className={star <= rating ? "text-primary" : "text-muted-foreground/30"}
            fill={star <= rating ? "currentColor" : "none"}
          />
        </button>
      ))}
    </div>
  );
}

type DrawerState = "collapsed" | "search" | "rides" | "finding" | "driver-found" | "in-ride" | "completed";

export default function Go() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [drawerState, setDrawerState] = useState<DrawerState>("collapsed");
  const [destination, setDestination] = useState("");
  const [panelHeight, setPanelHeight] = useState<number | undefined>(undefined);
  const [selectedRide, setSelectedRide] = useState(0);
  const [userRating, setUserRating] = useState(0);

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

  // Auto-advance from finding to driver-found after 2s
  useEffect(() => {
    if (drawerState !== "finding") return;
    const timer = setTimeout(() => setDrawerState("driver-found"), 2000);
    return () => clearTimeout(timer);
  }, [drawerState]);

  const handleSelectHistory = (name: string) => {
    setDestination(name);
  };

  const handleGo = () => {
    if (!destination) return;
    setDrawerState("rides");
  };

  const handleConfirmRide = () => {
    setDrawerState("finding");
  };

  const handleStartRide = () => {
    setDrawerState("in-ride");
  };

  const handleCompleteRide = () => {
    setDrawerState("completed");
  };

  const handleSubmitRating = () => {
    setDrawerState("collapsed");
    setDestination("");
    setSelectedRide(0);
    setUserRating(0);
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
          {/* COLLAPSED */}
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

          {/* SEARCH */}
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

          {/* RIDES */}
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

          {/* FINDING DRIVER */}
          {drawerState === "finding" && (
            <div className="flex flex-col items-center py-8 gap-4">
              <Loader2 className="text-primary animate-spin" size={40} />
              <p className="text-sm font-medium">Finding your driver...</p>
              <p className="text-xs text-muted-foreground">This usually takes a few seconds</p>
            </div>
          )}

          {/* DRIVER FOUND */}
          {drawerState === "driver-found" && (
            <div className="space-y-4">
              <p className="text-base font-semibold px-1">Driver en route</p>
              <div className="flex items-center gap-3 px-1">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-semibold">
                  {mockDriver.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium">{mockDriver.name}</p>
                    <div className="flex items-center gap-0.5">
                      <Star size={12} className="text-primary" fill="currentColor" />
                      <span className="text-xs text-muted-foreground">{mockDriver.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{mockDriver.color} {mockDriver.car} · {mockDriver.plate}</p>
                </div>
                <p className="text-sm font-semibold text-primary">{mockDriver.eta}</p>
              </div>
              <div className="border-t border-input" />
              <div className="flex items-center gap-3 px-1">
                <Navigation size={16} className="text-muted-foreground" />
                <p className="text-xs text-muted-foreground truncate">{destination}</p>
              </div>
              <div className="flex gap-2 px-1">
                <button className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-input py-2.5 text-sm font-medium hover:bg-muted">
                  <Phone size={16} />
                  Call
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-input py-2.5 text-sm font-medium hover:bg-muted">
                  <MessageSquare size={16} />
                  Message
                </button>
              </div>
            </div>
          )}

          {/* IN RIDE */}
          {drawerState === "in-ride" && (
            <div className="space-y-4">
              <p className="text-base font-semibold px-1">On your way</p>
              <div className="flex items-center gap-3 px-1">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
                  {mockDriver.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{mockDriver.name}</p>
                  <p className="text-xs text-muted-foreground">{mockDriver.color} {mockDriver.car}</p>
                </div>
              </div>
              <div className="border-t border-input" />
              <div className="flex items-center gap-3 px-1">
                <Navigation size={16} className="text-primary" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Heading to</p>
                  <p className="text-sm font-medium truncate">{destination}</p>
                </div>
              </div>
              <div className="rounded-lg bg-muted px-3 py-2 flex items-center justify-between">
                <p className="text-xs text-muted-foreground">Estimated arrival</p>
                <p className="text-sm font-semibold">12 min</p>
              </div>
            </div>
          )}

          {/* COMPLETED */}
          {drawerState === "completed" && (
            <div className="space-y-4">
              <div className="text-center space-y-1">
                <p className="text-base font-semibold">Ride complete</p>
                <p className="text-xs text-muted-foreground">You arrived at {destination}</p>
              </div>
              <div className="border-t border-input" />
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
                    {mockDriver.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{mockDriver.name}</p>
                    <p className="text-xs text-muted-foreground">{mockDriver.car}</p>
                  </div>
                </div>
                <p className="text-sm font-semibold">{rideOptions[selectedRide].price}</p>
              </div>
              <div className="border-t border-input" />
              <div className="space-y-2">
                <p className="text-sm font-medium text-center">How was your ride?</p>
                <StarRating rating={userRating} onRate={setUserRating} />
              </div>
            </div>
          )}
        </div>

        {/* BOTTOM BUTTONS */}
        {drawerState === "search" && (
          <div className="p-4 pt-0">
            <button
              onClick={handleGo}
              disabled={!destination}
              className="w-full rounded-lg bg-gradient-to-b from-[#7B5BC7] to-[#5B36AF] text-primary-foreground py-3 text-sm font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Go
            </button>
          </div>
        )}

        {drawerState === "rides" && (
          <div className="p-4 pt-0">
            <button
              onClick={handleConfirmRide}
              className="w-full rounded-lg bg-gradient-to-b from-[#7B5BC7] to-[#5B36AF] text-primary-foreground py-3 text-sm font-semibold hover:opacity-90"
            >
              Confirm {rideOptions[selectedRide].name} · {rideOptions[selectedRide].price}
            </button>
          </div>
        )}

        {drawerState === "driver-found" && (
          <div className="p-4 pt-0">
            <button
              onClick={handleStartRide}
              className="w-full rounded-lg bg-gradient-to-b from-[#7B5BC7] to-[#5B36AF] text-primary-foreground py-3 text-sm font-semibold hover:opacity-90"
            >
              Start Ride
            </button>
          </div>
        )}

        {drawerState === "in-ride" && (
          <div className="p-4 pt-0">
            <button
              onClick={handleCompleteRide}
              className="w-full rounded-lg bg-gradient-to-b from-[#7B5BC7] to-[#5B36AF] text-primary-foreground py-3 text-sm font-semibold hover:opacity-90"
            >
              Complete Ride
            </button>
          </div>
        )}

        {drawerState === "completed" && (
          <div className="p-4 pt-0">
            <button
              onClick={handleSubmitRating}
              disabled={userRating === 0}
              className="w-full rounded-lg bg-gradient-to-b from-[#7B5BC7] to-[#5B36AF] text-primary-foreground py-3 text-sm font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

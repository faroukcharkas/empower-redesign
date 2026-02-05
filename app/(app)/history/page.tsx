"use client";

import { MapPin, Navigation, CarFront } from "lucide-react";

const pastRides = [
  {
    id: 1,
    date: "Feb 3, 2026",
    from: "Current location",
    to: "Los Angeles International Airport",
    toAddress: "1 World Way, Los Angeles, CA 90045",
    driver: "Marcus J.",
    car: "Silver Toyota Camry",
    rideType: "Comfort",
    price: "$18.00",
  },
  {
    id: 2,
    date: "Feb 1, 2026",
    from: "Current location",
    to: "The Grove",
    toAddress: "189 The Grove Dr, Los Angeles, CA 90036",
    driver: "Aisha T.",
    car: "Black Honda Accord",
    rideType: "Standard",
    price: "$12.50",
  },
  {
    id: 3,
    date: "Jan 29, 2026",
    from: "Santa Monica Pier",
    to: "Crypto.com Arena",
    toAddress: "1111 S Figueroa St, Los Angeles, CA 90015",
    driver: "Devon R.",
    car: "White Tesla Model 3",
    rideType: "Premium",
    price: "$32.00",
  },
  {
    id: 4,
    date: "Jan 25, 2026",
    from: "Current location",
    to: "Griffith Observatory",
    toAddress: "2800 E Observatory Rd, Los Angeles, CA 90027",
    driver: "Priya K.",
    car: "Blue Hyundai Ioniq",
    rideType: "Standard",
    price: "$14.25",
  },
  {
    id: 5,
    date: "Jan 22, 2026",
    from: "Los Angeles International Airport",
    to: "The Grove",
    toAddress: "189 The Grove Dr, Los Angeles, CA 90036",
    driver: "Marcus J.",
    car: "Silver Toyota Camry",
    rideType: "XL",
    price: "$24.75",
  },
  {
    id: 6,
    date: "Jan 18, 2026",
    from: "Current location",
    to: "Santa Monica Pier",
    toAddress: "200 Santa Monica Pier, Santa Monica, CA 90401",
    driver: "Lena W.",
    car: "Gray Kia EV6",
    rideType: "Comfort",
    price: "$19.50",
  },
];

export default function History() {
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-4 pb-2">
        <h1 className="text-lg font-semibold">Your Rides</h1>
      </div>
      <div className="flex-1 overflow-y-auto">
        {pastRides.map((ride) => (
          <div key={ride.id} className="border-b border-input">
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">{ride.date}</p>
                <p className="text-sm font-semibold">{ride.price}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-muted-foreground shrink-0" />
                  <p className="text-sm truncate">{ride.from}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Navigation size={16} className="text-primary shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{ride.to}</p>
                    <p className="text-xs text-muted-foreground truncate">{ride.toAddress}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <CarFront size={14} className="text-muted-foreground" />
                <p className="text-xs text-muted-foreground">
                  {ride.rideType} · {ride.driver} · {ride.car}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

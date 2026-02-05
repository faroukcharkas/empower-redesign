"use client";

import {
  CreditCard,
  MapPin,
  Settings,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";

const menuItems: { icon: LucideIcon; label: string; destructive?: boolean }[] = [
  { icon: CreditCard, label: "Payment Methods" },
  { icon: MapPin, label: "Saved Places" },
  { icon: Settings, label: "Ride Preferences" },
  { icon: Shield, label: "Safety" },
  { icon: HelpCircle, label: "Support" },
  { icon: LogOut, label: "Sign Out", destructive: true },
];

export default function Me() {
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-6 flex flex-col items-center gap-3">
        <div className="w-20 h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-semibold">
          FC
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold">Farouk Charkas</p>
          <p className="text-sm text-muted-foreground">farouk@example.com</p>
        </div>
      </div>

      <div className="border-t border-input" />

      <div className="flex-1 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.label}
            className="flex items-center gap-3 w-full px-4 py-3.5 hover:bg-muted border-b border-input"
          >
            <item.icon
              size={20}
              className={item.destructive ? "text-destructive" : "text-primary"}
            />
            <span
              className={`flex-1 text-sm font-medium text-left ${
                item.destructive ? "text-destructive" : ""
              }`}
            >
              {item.label}
            </span>
            {!item.destructive && (
              <ChevronRight size={16} className="text-muted-foreground" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

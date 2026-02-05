"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { CarFront, History } from "lucide-react";

const tabs = [
  { href: "/go", label: "Go", icon: "carfront" },
  { href: "/history", label: "History", icon: "history" },
  { href: "/me", label: "Me", icon: "avatar" },
] as const;

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 min-h-0 overflow-hidden">{children}</div>
      <nav className="border-t border-input bg-white">
        <div className="flex items-center justify-around py-2">
          {tabs.map((tab) => {
            const isActive = pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className="flex flex-col items-center gap-0.5 px-3 py-1"
              >
                {tab.icon === "carfront" && (
                  <CarFront
                    size={22}
                    className={isActive ? "text-primary" : "text-muted-foreground"}
                    fill="none"
                  />
                )}
                {tab.icon === "history" && (
                  <History
                    size={22}
                    className={isActive ? "text-primary" : "text-muted-foreground"}
                    fill="none"
                  />
                )}
                {tab.icon === "avatar" && (
                  <div
                    className={`w-[22px] h-[22px] rounded-full flex items-center justify-center text-[10px] font-semibold ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "border border-muted-foreground text-muted-foreground"
                    }`}
                  >
                    FC
                  </div>
                )}
                <span
                  className={`text-[10px] font-medium ${
                    isActive ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {tab.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

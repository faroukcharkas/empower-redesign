"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => {
      router.push("/go");
    }, 5000);
    return () => clearTimeout(timeout);
  }, [router]);

  return (
    <div className="flex h-full items-center justify-center bg-primary relative overflow-hidden">
      <div className="absolute inset-0 animate-shimmer-up" />
      <Image
        src="/white-logo.png"
        alt="Logo"
        width={100}
        height={100}
        priority
      />
    </div>
  );
}

"use client";

import { cn } from "@/ui/utils/tailwind/cn";

import { GNB } from "./_components/GNB";
import { LNB } from "./_components/LNB";

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn(
        // 1. Layout
        "flex h-screen w-full flex-col",
        // 2. Color
        "bg-blue-50",
      )}
    >
      <div className={cn("flex h-full w-full flex-1")}>
        <div className={cn("flex")}>
          <LNB />
        </div>

        <div
          className={cn(
            // 1. Layout
            "flex w-full flex-col",
            // 6. Utility
            "overflow-auto",
          )}
        >
          <GNB />

          {children}
        </div>
      </div>
    </div>
  );
}

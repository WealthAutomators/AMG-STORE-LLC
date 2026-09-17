"use client";

import { Navbar } from "@/components/navbar/navbar";

export function SiteHeader() {
  return (
    <div className="sticky top-0 z-50 bg-background/95 shadow-[0_1px_0_0_var(--border)] backdrop-blur-md">
      <Navbar />
    </div>
  );
}

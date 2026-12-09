"use client";
import dynamic from "next/dynamic";

const BuildingScene = dynamic(() => import("./BuildingScene"), { ssr: false });

/** Fixed cinematic layer behind the whole page: planetary light arc + the assembling building. */
export default function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_0%,#0b2340_0%,#071426_40%,#05070b_75%)]" />
      <div className="absolute inset-0 opacity-80 md:opacity-100">
        <BuildingScene />
      </div>
      {/* keep copy readable on small screens */}
      <div className="absolute inset-0 bg-gradient-to-r from-void/70 via-void/20 to-transparent md:from-void/60 md:via-transparent" />
    </div>
  );
}

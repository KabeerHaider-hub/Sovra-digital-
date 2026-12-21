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
      {/* readability scrim: darkens the scene behind the copy while keeping the tower visible */}
      <div className="absolute inset-0 bg-void/55 md:bg-transparent md:bg-gradient-to-r md:from-void/90 md:via-void/60 md:to-void/20" />
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_25%_50%,rgba(5,7,11,0.55),transparent_75%)]" />
    </div>
  );
}

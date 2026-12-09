"use client";
import dynamic from "next/dynamic";

const BuildingScene = dynamic(() => import("./BuildingScene"), { ssr: false });

/** Fixed cinematic layer behind the whole page: planetary light arc + the assembling building. */
export default function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_0%,#0b2340_0%,#071426_40%,#05070b_75%)]" />
      {/* planetary arc */}
      <div className="absolute left-1/2 top-[58%] h-[120vh] w-[150vw] -translate-x-1/2 rounded-[50%] opacity-60 shadow-[0_-30px_120px_-20px_rgba(0,217,255,0.45),inset_0_40px_80px_-30px_rgba(117,223,255,0.35)] md:w-[120vw]" />
      <div className="absolute inset-0 opacity-75 md:opacity-100">
        <BuildingScene />
      </div>
      {/* keep copy readable on small screens */}
      <div className="absolute inset-0 bg-gradient-to-r from-void/70 via-void/20 to-transparent md:from-void/60 md:via-transparent" />
    </div>
  );
}

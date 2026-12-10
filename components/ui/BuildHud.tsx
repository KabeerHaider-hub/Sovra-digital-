"use client";
import { useEffect, useState } from "react";

/** Small construction read-out: the HQ is "built" as the visitor scrolls. */
export default function BuildHud() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setP(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const pct = Math.round(p * 100);
  const floor = Math.min(14, Math.max(0, Math.floor(((p - 0.04) / 0.84) * 14) + 1));
  return (
    <div aria-hidden="true" className="no-print pointer-events-none fixed bottom-6 left-6 z-40 hidden font-mono text-[0.62rem] uppercase tracking-[0.2em] text-silver/80 md:block">
      <div className="flex items-center gap-3">
        <span className="text-ice">{pct === 100 ? "THRONZ HQ · complete" : `Building THRONZ HQ · L${String(floor).padStart(2, "0")}`}</span>
      </div>
      <div className="mt-2 h-px w-44 bg-ice/15">
        <div className="h-px bg-cyan shadow-[0_0_8px_#00d9ff]" style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-1.5">{String(pct).padStart(3, "0")}%</div>
    </div>
  );
}

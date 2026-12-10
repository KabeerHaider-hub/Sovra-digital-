/**
 * ThronZ Digital mark: three architectural pillars rising into a crown,
 * with a circuit node at the apex. Works as a one-colour mark down to 16px.
 */
type Props = { size?: number; mono?: string; className?: string; animated?: boolean };

export function LogoMark({ size = 32, mono, className, animated }: Props) {
  const a = mono ?? "url(#sv-a)";
  const b = mono ?? "url(#sv-b)";
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      {!mono && (
        <defs>
          <linearGradient id="sv-a" x1="0" y1="0" x2="0" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F4F7FB" />
            <stop offset="1" stopColor="#75DFFF" />
          </linearGradient>
          <linearGradient id="sv-b" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F3E5AB" />
            <stop offset="1" stopColor="#D4AF37" />
          </linearGradient>
        </defs>
      )}
      {/* base slab */}
      <rect x="4" y="25" width="24" height="3" rx="0.6" fill={a} />
      {/* side pillars with chamfered tops */}
      <path d="M5 23V12.5L9.5 9V23H5Z" fill={a} />
      <path d="M27 23V12.5L22.5 9V23H27Z" fill={a} />
      {/* central tower */}
      <path d="M12 23V8L16 4L20 8V23H12Z" fill={b} />
      {/* circuit node */}
      <circle cx="16" cy="13.5" r="1.6" fill={mono ? "#05070B" : "#05070B"}>
        {animated && <animate attributeName="r" values="1.2;2;1.2" dur="2.4s" repeatCount="indefinite" />}
      </circle>
      <path d="M16 15.5V23" stroke={mono ? "#05070B" : "#05070B"} strokeWidth="1.1" />
    </svg>
  );
}

export function Logo({ size = 30, animated }: { size?: number; animated?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark size={size} animated={animated} />
      <span className="leading-none">
        <span className="block font-display text-[1.05rem] font-semibold tracking-[0.28em] text-snow">THRON<span className="text-cyan">Z</span></span>
        <span className="mt-0.5 block font-mono text-[0.55rem] tracking-[0.55em] text-ice/80">DIGITAL</span>
      </span>
    </span>
  );
}

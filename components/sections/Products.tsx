"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Bot, MessageCircle, Phone, AtSign, CalendarCheck, Filter, Send, Database } from "lucide-react";
import { Reveal, SectionHead } from "@/components/ui/Reveal";

/* ---------------------------------------------------------------- Audit teaser */
const auditCats = [
  ["Website performance", 72], ["Technical SEO", 64], ["On-page SEO", 58], ["Mobile friendliness", 90], ["Conversion experience", 41],
  ["Contact accessibility", 80], ["Chat & booking", 20], ["Reviews & reputation", 35], ["Ads & tracking", 50], ["AI search visibility", 45],
] as const;

export function AuditTeaser() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section id="audit" className="section scroll-mt-20">
      <div className="container-x grid items-center gap-10 lg:gap-14 lg:grid-cols-2 [&>*]:min-w-0">
        <div className="min-w-0">
          <SectionHead
            eyebrow="ThronZ AI Audit · free"
            title={
              <>
                Your website is telling a story. <span className="text-cyan-grad">Let’s see what it’s costing you.</span>
              </>
            }
            sub="Enter your website URL and discover the opportunities hiding inside your digital presence. Ten categories, a score out of 100 and three fixes you can make this week."
          />
          <Reveal delay={0.1}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                router.push(`/audit?url=${encodeURIComponent(url)}`);
              }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="teaser-url" className="sr-only">Website URL</label>
              <input id="teaser-url" value={url} onChange={(e) => setUrl(e.target.value)} required placeholder="yourbusiness.com" className="field !rounded-full !px-5 sm:flex-1" />
              <button className="btn-primary justify-center">Run free audit <ArrowUpRight size={16} /></button>
            </form>
            <p className="mt-3 text-xs text-silver/70">The audit really inspects the page. Anything we can’t measure is labelled “not measured”.</p>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <div ref={ref} className="glass relative rounded-[1.75rem] p-5 sm:p-7">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ice">Audit report</span>
              <span className="sample-tag">Example interface</span>
            </div>
            <div className="mt-6 flex items-center gap-6">
              <ScoreRing score={inView ? 56 : 0} />
              <div className="min-w-0">
                <p className="break-words font-display text-xl sm:text-2xl">examplebusiness.com</p>
                <p className="mt-1 text-sm text-silver">3 quick wins found · 10 categories</p>
              </div>
            </div>
            <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {auditCats.map(([name, v], i) => (
                <li key={name}>
                  <div className="flex justify-between text-xs text-silver"><span>{name}</span><span className="font-mono">{v}</span></div>
                  <div className="mt-1.5 h-[3px] rounded bg-ice/10">
                    <motion.div className="h-full rounded bg-cyan shadow-[0_0_8px_#00d9ff]" initial={{ width: 0 }} animate={{ width: inView ? `${v}%` : 0 }} transition={{ duration: 1.2, delay: 0.05 * i }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ScoreRing({ score, size = 112 }: { score: number; size?: number }) {
  const r = 46;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox="0 0 112 112" className="shrink-0" role="img" aria-label={`Score ${score} out of 100`}>
      <circle cx="56" cy="56" r={r} stroke="rgba(117,223,255,0.12)" strokeWidth="6" fill="none" />
      <circle cx="56" cy="56" r={r} stroke="url(#ring)" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - score / 100)} transform="rotate(-90 56 56)" style={{ transition: "stroke-dashoffset 1.4s cubic-bezier(.22,1,.36,1)" }} />
      <defs>
        <linearGradient id="ring" x1="0" x2="1"><stop stopColor="#75dfff" /><stop offset="1" stopColor="#00d9ff" /></linearGradient>
      </defs>
      <text x="56" y="62" textAnchor="middle" className="fill-snow font-display" fontSize="28">{score}</text>
      <text x="56" y="80" textAnchor="middle" fill="#aab6c5" fontSize="9" letterSpacing="2">/ 100</text>
    </svg>
  );
}


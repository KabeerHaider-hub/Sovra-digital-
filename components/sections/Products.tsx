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
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div>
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
          <div ref={ref} className="glass relative rounded-[1.75rem] p-7">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ice">Audit report</span>
              <span className="sample-tag">Example interface</span>
            </div>
            <div className="mt-6 flex items-center gap-6">
              <ScoreRing score={inView ? 56 : 0} />
              <div>
                <p className="font-display text-2xl">examplebusiness.com</p>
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

/* ---------------------------------------------------------------- Royal Receptionist */
const rrScript: { who: "c" | "ai" | "sys"; text: string }[] = [
  { who: "c", text: "Hi, I want to book an appointment." },
  { who: "ai", text: "Absolutely, I’d be happy to help. Are you looking for a consultation or a follow-up appointment?" },
  { who: "c", text: "A consultation. First time." },
  { who: "ai", text: "Welcome! Could I take your name and the best number to confirm on?" },
  { who: "c", text: "Sara Ahmed, 555 0142." },
  { who: "ai", text: "Thanks, Sara. I have Thursday 11:00 or Friday 15:30 available. Which suits you?" },
  { who: "c", text: "Friday works." },
  { who: "sys", text: "Appointment request prepared · Friday 15:30 · new patient · sent to front desk" },
];

const rrFeatures = [
  { icon: Bot, t: "Website chatbot" },
  { icon: Phone, t: "AI voice receptionist" },
  { icon: Filter, t: "Lead qualification" },
  { icon: CalendarCheck, t: "Appointment scheduling" },
  { icon: Send, t: "Automated follow-ups" },
  { icon: Database, t: "Customer details to your CRM" },
  { icon: MessageCircle, t: "WhatsApp (when configured)" },
  { icon: AtSign, t: "Instagram DMs (when configured)" },
];

export function RoyalReceptionist() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-120px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setN((v) => (v >= rrScript.length + 3 ? 0 : v + 1)), 1500);
    return () => clearInterval(id);
  }, [inView]);

  return (
    <section id="receptionist" className="section scroll-mt-20">
      <div className="container-x">
        <div className="glass-strong relative overflow-hidden rounded-[2.25rem] p-7 md:p-14">
          <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-cyan/20 blur-[120px]" />
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="font-serif text-sm tracking-[0.3em] text-champagne">ROYAL RECEPTIONIST · BY THRONZ DIGITAL</p>
              <h2 className="mt-5 font-display text-4xl font-medium leading-[1.02] md:text-6xl">
                Your business never sleeps. <span className="text-cyan-grad">Neither should your receptionist.</span>
              </h2>
              <p className="mt-6 text-lg text-silver">
                An AI communication system trained on your business. It answers enquiries around the clock, qualifies leads, schedules appointments and hands anything sensitive to your team.
              </p>
              <ul className="mt-8 grid grid-cols-2 gap-3">
                {rrFeatures.map((f) => (
                  <li key={f.t} className="flex items-center gap-2.5 text-sm text-snow/90"><f.icon size={16} className="shrink-0 text-cyan" /> {f.t}</li>
                ))}
              </ul>
              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-ice/10 pt-8">
                <div><p className="text-xs uppercase tracking-[0.2em] text-silver">Setup</p><p className="mt-1 font-display text-3xl text-gold-grad">$300 – $600</p></div>
                <div><p className="text-xs uppercase tracking-[0.2em] text-silver">Monthly</p><p className="mt-1 font-display text-3xl text-gold-grad">$150 – $400</p></div>
              </div>
              <p className="mt-3 text-xs text-silver/70">Final pricing depends on requirements, usage and integrations. Niche templates for dental, real estate, salons and e-commerce. English and Arabic.</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#contact" className="btn-primary">Request a demo <ArrowUpRight size={16} /></a>
              </div>
              <div className="mt-8">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-silver/70">Integration-ready architecture (connected per client)</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Voiceflow", "Botpress", "Vapi", "Retell", "ManyChat", "WhatsApp Business API"].map((x) => (
                    <span key={x} className="rounded-full border border-ice/15 px-3 py-1 text-xs text-silver">{x}</span>
                  ))}
                </div>
              </div>
            </div>
            <div ref={ref} className="relative mx-auto w-full max-w-sm">
              <div className="rounded-[2.5rem] border border-ice/20 bg-void/80 p-3 shadow-[0_40px_100px_-30px_rgba(0,217,255,0.5)]">
                <div className="rounded-[2rem] bg-night p-4">
                  <div className="flex items-center gap-3 border-b border-ice/10 pb-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-cyan/15 text-cyan animate-pulse-ring"><Bot size={16} /></span>
                    <div>
                      <p className="text-sm font-medium">Front Desk · AI</p>
                      <p className="text-[0.65rem] text-cyan">online 24/7</p>
                    </div>
                    <span className="sample-tag ml-auto">Simulated</span>
                  </div>
                  <div className="flex h-[420px] flex-col justify-end gap-2 overflow-hidden pt-3">
                    {rrScript.slice(0, Math.min(n, rrScript.length)).map((m, i) => (
                      <motion.p
                        key={i}
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        className={
                          m.who === "c"
                            ? "ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-white/10 px-3 py-2 text-[0.82rem]"
                            : m.who === "ai"
                              ? "max-w-[85%] rounded-2xl rounded-bl-sm bg-cyan/12 px-3 py-2 text-[0.82rem] text-ice"
                              : "rounded-xl border border-champagne/30 bg-champagne/5 px-3 py-2 font-mono text-[0.65rem] uppercase tracking-wide text-champagne"
                        }
                      >
                        {m.text}
                      </motion.p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

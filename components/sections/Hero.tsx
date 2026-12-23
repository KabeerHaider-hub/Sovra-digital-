"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown, Bot, CalendarCheck, Zap } from "lucide-react";
import { useEffect, useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center px-5 pb-14 pt-28 md:px-10 md:pb-24 md:pt-32">
      <div className="container-x w-full">
        <div className="max-w-3xl">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="eyebrow">
            [ THRONZ DIGITAL · Full-service digital agency ]
          </motion.p>
          <h1 className="mt-6 font-display text-[2.9rem] font-medium leading-[0.98] tracking-[-0.02em] text-snow sm:text-6xl md:text-7xl xl:text-[5.6rem]">
            {["Everything Digital.", "One Team."].map((line, i) => (
              <motion.span key={line} className="block" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1 + i * 0.12, ease }}>
                {line}
              </motion.span>
            ))}
            <motion.span className="block text-cyan-grad" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.34, ease }}>
              Smarter Prices.
            </motion.span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 1 }} className="mt-7 font-serif text-sm tracking-[0.25em] text-champagne md:text-base">
            BUILD · SELL · GROW · RULE YOUR MARKET
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.9, ease }} className="mt-5 max-w-xl text-lg leading-relaxed text-silver">
            Websites, mobile apps, software, AI automation, online stores, marketplaces, SEO, ads, social media, branding and ebooks, built and run by one team for businesses in the US, UK and worldwide.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95, duration: 0.9, ease }} className="mt-10 flex flex-wrap gap-3">
            <a href="#services" className="btn-primary">
              Explore our services <ArrowDown size={16} />
            </a>
            <Link href="/audit" className="btn-gold">
              Get your free AI audit <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        </div>

        <DashboardPreview />

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} className="absolute bottom-8 right-5 hidden font-mono text-[0.65rem] tracking-[0.25em] text-silver md:right-10 md:block">
          [ SCROLL ] · WATCH THRONZ HQ RISE
        </motion.div>
      </div>
    </section>
  );
}

const tabs = [
  { id: "leads", label: "Leads", icon: Zap },
  { id: "chat", label: "AI Chat", icon: Bot },
  { id: "booked", label: "Bookings", icon: CalendarCheck },
] as const;

/** Floating, interactive product preview. Clearly marked as sample data. */
function DashboardPreview() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("leads");
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1800);
    return () => clearInterval(id);
  }, []);
  const bars = [38, 52, 44, 63, 58, 72, 66, 80, 74, 88].map((v, i) => Math.max(18, Math.min(96, v + Math.sin(tick + i) * 6)));

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.1, duration: 1.1, ease }}
      className="glass relative mt-14 w-full max-w-[300px] rounded-3xl p-5 shadow-[0_30px_80px_-30px_rgba(0,217,255,0.45)] lg:absolute lg:bottom-16 lg:right-10 lg:mt-0 lg:animate-float"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ice">Growth OS · live preview</span>
        <span className="sample-tag">Sample data</span>
      </div>
      <div className="mt-4 flex gap-1 rounded-full bg-void/50 p-1" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 text-[0.7rem] transition ${tab === t.id ? "bg-cyan/15 text-snow" : "text-silver hover:text-snow"}`}
          >
            <t.icon size={12} /> {t.label}
          </button>
        ))}
      </div>
      {tab === "leads" && (
        <div className="mt-4">
          <div className="flex items-end justify-between">
            <span className="font-display text-4xl text-snow">{126 + (tick % 7)}</span>
            <span className="text-xs text-silver">enquiries this month</span>
          </div>
          <div className="mt-4 flex h-20 items-end gap-1.5">
            {bars.map((h, i) => (
              <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-cyan/20 to-cyan/80 transition-all duration-700" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      )}
      {tab === "chat" && (
        <div className="mt-4 space-y-2 text-[0.78rem]">
          <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-white/10 px-3 py-2">Do you have a slot tomorrow?</p>
          <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-cyan/15 px-3 py-2 text-ice">Yes: 10:30 or 4:00. Which works for you?</p>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-silver">Replied in 4s · handled by AI</p>
        </div>
      )}
      {tab === "booked" && (
        <ul className="mt-4 space-y-2 text-[0.78rem]">
          {["Consultation · 10:30", "Follow-up · 13:00", "Viewing · 16:00"].map((b, i) => (
            <li key={b} className="flex items-center justify-between rounded-xl bg-void/40 px-3 py-2">
              <span>{b}</span>
              <span className={`h-1.5 w-1.5 rounded-full ${i === tick % 3 ? "bg-cyan shadow-[0_0_8px_#00d9ff]" : "bg-ice/30"}`} />
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}

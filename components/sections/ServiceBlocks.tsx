"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Plus, Globe, Smartphone, Layers, Cpu, ShoppingCart, Store, Search, Target, Megaphone, Gem, BookOpen, Hammer, Zap, TrendingUp, Sparkles } from "lucide-react";
import { Reveal, SectionHead } from "@/components/ui/Reveal";
import { groups, services, usd, priceLabel, type ServiceDef, type Pkg } from "@/lib/services";

export const serviceIcons: Record<ServiceDef["icon"], React.ElementType> = {
  globe: Globe, phone: Smartphone, layers: Layers, cpu: Cpu, cart: ShoppingCart, store: Store,
  search: Search, target: Target, megaphone: Megaphone, gem: Gem, book: BookOpen,
};

/* ---------------------------------------------------------------- Pillars: one partner */
const pillars = [
  { icon: Hammer, t: "Build", d: "Websites, mobile apps, custom software and AI, engineered to scale with you." },
  { icon: Zap, t: "Automate", d: "Chatbots and workflows that answer leads instantly and remove repetitive work." },
  { icon: ShoppingCart, t: "Sell", d: "Online stores and marketplaces that put your products in front of buyers." },
  { icon: TrendingUp, t: "Grow", d: "SEO, ads, social and branding that turn attention into revenue." },
];

export function Pillars() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHead
          eyebrow="Why ThronZ"
          title={<>One partner. <span className="text-cyan-grad">Your whole digital engine.</span></>}
          sub="Most businesses juggle a web developer, an app team, a marketer, a designer and a marketplace freelancer. ThronZ Digital replaces the patchwork with one team and one plan, at prices built for growing businesses."
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:mt-14 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.06} className="glass rounded-[1.5rem] p-5 sm:rounded-[1.75rem] sm:p-7">
              <span className="grid h-10 w-10 sm:h-12 sm:w-12 place-items-center rounded-2xl border border-ice/20 bg-void/50 text-cyan"><p.icon size={20} /></span>
              <p className="mt-4 font-mono text-xs text-silver/60 sm:mt-6">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 font-display text-2xl sm:mt-2 sm:text-3xl">{p.t}</h3>
              <p className="mt-2 text-sm text-silver sm:mt-3 sm:text-base">{p.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Services grid (grouped) */
export function ServicesGrid({ heading = true }: { heading?: boolean }) {
  return (
    <section id="services" className="section scroll-mt-20">
      <div className="container-x">
        {heading && (
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHead
              eyebrow="Services"
              title={<>Eleven services. <span className="font-serif italic text-champagne">One</span> team.</>}
              sub="Pick one service, or let us run your whole growth engine. Every service has clear starting packages."
            />
            <Link href="/services" className="btn-ghost w-fit">All services <ArrowUpRight size={14} /></Link>
          </div>
        )}
        <div className="mt-10 md:mt-14 space-y-12 md:space-y-16">
          {groups.map((g) => (
            <div key={g.id}>
              <Reveal className="flex flex-col gap-2 border-b border-ice/10 pb-4 md:flex-row md:items-baseline md:justify-between">
                <h3 className="font-serif text-lg tracking-[0.3em] text-champagne">{g.title.toUpperCase()}</h3>
                <p className="text-sm text-silver">{g.line}</p>
              </Reveal>
              <div className="mt-5 grid gap-3 sm:gap-4 md:mt-6 md:grid-cols-2 xl:grid-cols-3">
                {services.filter((s) => s.group === g.id).map((s, i) => <ServiceCard key={s.slug} s={s} delay={i * 0.06} />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ s, delay }: { s: ServiceDef; delay: number }) {
  const Icon = serviceIcons[s.icon];
  const ref = useRef<HTMLAnchorElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current!.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Reveal delay={delay} className="h-full">
      <Link
        ref={ref}
        href={`/services/${s.slug}`}
        onPointerMove={onMove}
        className="glass group relative flex h-full flex-col rounded-[1.5rem] p-5 transition-colors sm:rounded-[1.75rem] sm:p-7 duration-500 hover:border-cyan/40"
        style={{ backgroundImage: "radial-gradient(400px circle at var(--mx,50%) var(--my,50%), rgba(0,217,255,0.10), transparent 60%)" }}
      >
        <div className="flex items-start justify-between gap-4">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-ice/20 bg-void/50 text-cyan sm:h-12 sm:w-12 sm:rounded-2xl"><Icon size={20} /></span>
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-champagne/80">{priceLabel(s)}</span>
        </div>
        <h4 className="mt-4 font-display text-xl text-snow sm:mt-6 sm:text-2xl">{s.title}</h4>
        <p className="mt-2 text-sm text-silver sm:mt-3 sm:text-base">{s.short}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 sm:pt-6 text-sm text-snow transition-colors group-hover:text-cyan">
          View packages <ArrowUpRight size={14} />
        </span>
      </Link>
    </Reveal>
  );
}

/* ---------------------------------------------------------------- Pricing overview (homepage) */
export function PricingOverview() {
  const [tab, setTab] = useState<"one-time" | "monthly">("one-time");
  const rows = services.filter((s) => s.packages[0].billing === tab);
  return (
    <section id="pricing" className="section scroll-mt-20">
      <div className="container-x">
        <SectionHead align="center" eyebrow="Pricing" title={<>Clear starting prices. <span className="text-cyan-grad">No surprises.</span></>} sub="Build projects are a one-time fee. Marketing and marketplace plans are monthly. Every package has a fixed written scope before work starts." />
        <div className="mt-8 flex justify-center">
          <div className="flex rounded-full border border-ice/15 p-1" role="tablist">
            {(["one-time", "monthly"] as const).map((k) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`rounded-full px-5 py-2 text-sm transition ${tab === k ? "bg-cyan text-void" : "text-silver hover:text-snow"}`}>
                {k === "one-time" ? "One-time projects" : "Monthly plans"}
              </button>
            ))}
          </div>
        </div>
        <ul className="mt-10 divide-y divide-ice/10 border-y border-ice/10">
          {rows.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}#packages`} className="group grid gap-2 py-5 md:grid-cols-12 md:items-center">
                <span className="font-display text-xl transition-colors group-hover:text-cyan md:col-span-4">{s.title}</span>
                <span className="text-sm text-silver md:col-span-5">{s.packages.length} packages · {s.packages.map((p) => p.name).join(", ")}</span>
                <span className="font-display text-lg text-gold-grad md:col-span-3 md:text-right">{priceLabel(s)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-champagne/30 p-6 sm:flex-row sm:items-center">
          <p className="text-silver"><span className="text-snow">Need a mix of services?</span> Tell us what you need and we&apos;ll build one custom package and quote around it.</p>
          <Link href="/contact" className="btn-gold shrink-0">Get a custom quote</Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Packages (service page) */
export function Packages({ s }: { s: ServiceDef }) {
  return (
    <section id="packages" className="section scroll-mt-20">
      <div className="container-x">
        <SectionHead align="center" eyebrow="Packages" title={<>Transparent <span className="text-cyan-grad">starting packages.</span></>} sub={s.packages[0].billing === "monthly" ? "Monthly plans. Change or upgrade as you grow." : "One-time fee, agreed in writing before work starts."} />
        <div className={`mt-10 grid gap-6 sm:gap-5 md:mt-14 md:grid-cols-2 ${s.packages.length === 4 ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}>
          {s.packages.map((p, i) => <PackageCard key={p.name} s={s} p={p} delay={(i % 3) * 0.08} />)}
        </div>
        <Reveal className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-champagne/30 p-6 sm:flex-row sm:items-center">
          <p className="text-silver"><span className="text-snow">Need something different?</span> Pick exactly what you need and we&apos;ll build a custom package and quote around it.</p>
          <Link href={`/contact?service=${encodeURIComponent(s.title)}&package=Custom`} className="btn-gold shrink-0">Build a custom package</Link>
        </Reveal>
        {s.note && <p className="mt-6 text-center text-sm text-ice/80">{s.note}</p>}
      </div>
    </section>
  );
}

function PackageCard({ s, p, delay }: { s: ServiceDef; p: Pkg; delay: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <div className={`relative flex h-full flex-col rounded-[1.5rem] p-6 sm:rounded-[1.75rem] sm:p-8 ${p.popular ? "glass-strong border-cyan/40 shadow-[0_30px_90px_-30px_rgba(0,217,255,0.55)]" : "glass"}`}>
        {p.popular && <span className="absolute -top-3 left-8 rounded-full bg-cyan px-3 py-1 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-void">Most popular</span>}
        <p className="font-serif text-lg tracking-[0.2em] text-snow">{p.name.toUpperCase()}</p>
        <p className="mt-2 text-sm text-silver">Ideal for {p.for.charAt(0).toLowerCase() + p.for.slice(1)}</p>
        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-silver sm:mt-8">Starting at</p>
        <p className="mt-1 font-display text-4xl">{usd(p.price)}</p>
        <p className="text-sm text-silver">{p.billing === "monthly" ? "per month" : "one-time fee"}</p>
        <ul className="mt-6 space-y-2.5 sm:mt-8 sm:space-y-3">
          {p.features.map((f) => <li key={f} className="flex gap-3 text-sm"><Check size={16} className="mt-0.5 shrink-0 text-cyan" />{f}</li>)}
        </ul>
        <Link href={`/contact?service=${encodeURIComponent(s.title)}&package=${encodeURIComponent(p.name)}`} className={`mt-8 justify-center sm:mt-10 ${p.popular ? "btn-primary" : "btn-ghost"}`}>Get started</Link>
      </div>
    </Reveal>
  );
}

/* ---------------------------------------------------------------- Generic blocks */
export function Included({ s }: { s: ServiceDef }) {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHead eyebrow="What's included" title={<>Everything done <span className="text-cyan-grad">for you.</span></>} />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:mt-14 lg:grid-cols-4">
          {s.included.map((it, i) => (
            <Reveal key={it.t} delay={(i % 4) * 0.05} className="glass rounded-2xl p-4 sm:p-6">
              <Sparkles size={16} className="text-cyan" />
              <h3 className="mt-3 font-display text-base leading-snug sm:mt-4 sm:text-xl">{it.t}</h3>
              <p className="mt-1.5 text-xs text-silver sm:mt-2 sm:text-sm">{it.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Steps({ eyebrow = "Process", title, steps }: { eyebrow?: string; title: React.ReactNode; steps: { t: string; d?: string }[] }) {
  return (
    <section id="process" className="section scroll-mt-20">
      <div className="container-x">
        <SectionHead eyebrow={eyebrow} title={title} />
        <ol className="relative mt-10 md:mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-ice/10 bg-ice/10 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.05} className="h-full">
              <li className="group h-full bg-void/80 p-5 backdrop-blur-md sm:p-7 transition-colors hover:bg-night/90">
                <span className="font-display text-4xl text-transparent [-webkit-text-stroke:1px_rgba(117,223,255,0.45)] transition-colors group-hover:text-cyan/20 sm:text-5xl">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-xl sm:mt-6">{s.t}</h3>
                {s.d && <p className="mt-3 text-sm text-silver">{s.d}</p>}
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WhyUs({ s }: { s: ServiceDef }) {
  return (
    <section className="section">
      <div className="container-x grid gap-8 lg:gap-12 lg:grid-cols-12 [&>*]:min-w-0">
        <div className="lg:col-span-5">
          <SectionHead eyebrow="Why choose us" title={<>Why brands pick <span className="text-cyan-grad">ThronZ Digital.</span></>} />
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {s.why.map((w, i) => (
            <Reveal key={w.t} delay={i * 0.05} className="glass rounded-2xl p-5 sm:p-6">
              <p className="flex items-center gap-2 font-display text-xl"><Check size={18} className="text-cyan" />{w.t}</p>
              <p className="mt-2 text-sm text-silver">{w.d}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FaqList({ items, eyebrow = "FAQ" }: { items: { q: string; a: string }[]; eyebrow?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <section id="faq" className="section scroll-mt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="container-x grid gap-6 lg:gap-12 lg:grid-cols-12 [&>*]:min-w-0">
        <div className="lg:col-span-4"><SectionHead eyebrow={eyebrow} title={<>Straight <span className="text-cyan-grad">answers.</span></>} /></div>
        <ul className="lg:col-span-8">
          {items.map((f, i) => (
            <li key={f.q} className="border-b border-ice/10">
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 py-5 text-left md:gap-6 md:py-6">
                <span className="font-display text-lg md:text-2xl">{f.q}</span>
                <Plus size={20} className={`shrink-0 text-cyan transition-transform duration-300 ${open === i ? "rotate-45" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-silver">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Page hero (inner pages) */
export function PageHero({ eyebrow, line1, line2, sub, children }: { eyebrow: string; line1: string; line2: string; sub: string; children?: React.ReactNode }) {
  const ease = [0.22, 1, 0.36, 1] as const;
  return (
    <section className="relative flex min-h-0 items-center px-5 pb-6 pt-28 md:min-h-[68svh] md:pb-10 md:pt-36 md:px-10">
      <div className="container-x w-full">
        <div className="max-w-3xl">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="eyebrow">[ {eyebrow} ]</motion.p>
          <h1 className="mt-6 font-display text-[2.6rem] font-medium leading-[0.98] tracking-[-0.02em] text-snow sm:text-6xl md:text-7xl">
            <motion.span className="block" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1, ease }}>{line1}</motion.span>
            <motion.span className="block text-cyan-grad" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.22, ease }}>{line2}</motion.span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.9, ease }} className="mt-7 max-w-2xl text-lg leading-relaxed text-silver">{sub}</motion.p>
          {children && <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, duration: 0.9, ease }} className="mt-10 flex flex-wrap gap-3">{children}</motion.div>}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ title = "Ready to grow?", sub = "Book a free strategy call. We'll review your business and show you the fastest wins, no strings attached." }: { title?: string; sub?: string }) {
  return (
    <section className="section !pb-24 text-center md:!pb-32">
      <div className="container-x">
        <Reveal>
          <h2 className="mx-auto max-w-4xl font-display text-5xl font-medium leading-[0.98] md:text-7xl">{title.split(" ").slice(0, -1).join(" ")} <span className="text-cyan-grad">{title.split(" ").slice(-1)}</span></h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-silver">{sub}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn-primary">Book a free call <ArrowUpRight size={16} /></Link>
            <Link href="/audit" className="btn-gold">Free AI audit</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

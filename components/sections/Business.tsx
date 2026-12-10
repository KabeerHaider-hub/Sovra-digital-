"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Plus, Stethoscope, Building2, Wrench, ShoppingBag, Crown, Users } from "lucide-react";
import { Reveal, SectionHead } from "@/components/ui/Reveal";
import { industries, processSteps, tiers, tierCompare, oneTime, retainers, roadmapProducts, faqs } from "@/lib/content";

/* ---------------------------------------------------------------- Industries */
const indIcons = { clinics: Stethoscope, realestate: Building2, local: Wrench, ecommerce: ShoppingBag } as const;

export function Industries() {
  const [active, setActive] = useState(industries[0].id);
  const ind = industries.find((i) => i.id === active)!;
  return (
    <section id="industries" className="section scroll-mt-20">
      <div className="container-x">
        <SectionHead eyebrow="Industries" title={<>Built for businesses where <span className="text-cyan-grad">every enquiry counts.</span></>} sub="We start where AI makes the clearest difference: clinics, real estate, local services and Shopify brands across the US, UK and UAE." />
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible" role="tablist" aria-label="Industries">
            {industries.map((i) => {
              const Icon = indIcons[i.id as keyof typeof indIcons];
              const on = i.id === active;
              return (
                <button
                  key={i.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i.id)}
                  className={`flex shrink-0 items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-all lg:py-6 ${on ? "border-cyan/40 bg-cyan/10" : "border-ice/10 bg-void/30 hover:border-ice/25"}`}
                >
                  <Icon size={20} className={on ? "text-cyan" : "text-silver"} />
                  <span className={`font-display text-lg lg:text-xl ${on ? "text-snow" : "text-silver"}`}>{i.name}</span>
                </button>
              );
            })}
          </div>
          <div className="glass relative min-h-[380px] overflow-hidden rounded-[1.75rem] p-7 md:p-10 lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div key={ind.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4 }}>
                <p className="eyebrow">{ind.name}</p>
                <h3 className="mt-4 font-display text-3xl leading-tight md:text-4xl">{ind.headline}</h3>
                <p className="mt-5 max-w-2xl text-silver"><span className="text-snow">The problem: </span>{ind.problem}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {ind.solution.map((s) => (
                    <li key={s} className="flex items-start gap-3 rounded-xl border border-ice/10 bg-void/40 px-4 py-3 text-sm"><Check size={16} className="mt-0.5 shrink-0 text-cyan" />{s}</li>
                  ))}
                </ul>
                <a href="#contact" className="btn-ghost mt-8">Plan my {ind.name.split(" ")[0].toLowerCase()} system <ArrowUpRight size={14} /></a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Work (concepts) */
const concepts = [
  { title: "Always-open front desk", industry: "Dental clinic · UK", challenge: "After-hours calls and Instagram DMs go unanswered.", services: ["AI receptionist", "Booking flow", "Local SEO"], hue: "from-cyan/30" },
  { title: "Qualified before the call", industry: "Real estate · Dubai", challenge: "Portal leads arrive faster than agents can qualify them.", services: ["Lead qualification bot", "Arabic + English", "CRM routing"], hue: "from-ice/30" },
  { title: "The faster store", industry: "Skincare DTC · US", challenge: "Slow product pages and repeated support questions.", services: ["Shopify rebuild", "AI support", "Abandoned cart flows"], hue: "from-champagne/25" },
];

export function Work() {
  return (
    <section id="work" className="section scroll-mt-20">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead eyebrow="Our work" title={<>Concept studios. <span className="font-serif italic text-champagne">Real</span> case studies soon.</>} sub="We publish client names and numbers only when they’re real and approved. Until then, here’s how we’d approach three typical briefs." />
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {concepts.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08} className={i === 1 ? "md:translate-y-12" : ""}>
              <article className="glass group h-full overflow-hidden rounded-[1.75rem]">
                <div className={`relative h-48 bg-gradient-to-br ${c.hue} to-night`}>
                  <div className="absolute inset-6 rounded-xl border border-ice/20 bg-void/40 p-4 transition-transform duration-700 group-hover:-translate-y-1">
                    <div className="h-2 w-1/2 rounded bg-snow/60" />
                    <div className="mt-2 h-2 w-1/3 rounded bg-snow/30" />
                    <div className="mt-6 grid grid-cols-3 gap-2">
                      {[0, 1, 2].map((k) => <div key={k} className="h-12 rounded-lg bg-ice/10" />)}
                    </div>
                  </div>
                  <span className="sample-tag absolute left-4 top-4">Concept · not a client project</span>
                </div>
                <div className="p-6">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ice">{c.industry}</p>
                  <h3 className="mt-3 font-display text-2xl">{c.title}</h3>
                  <p className="mt-3 text-sm text-silver"><span className="text-snow">Challenge: </span>{c.challenge}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {c.services.map((s) => <li key={s} className="rounded-full border border-ice/15 px-2.5 py-1 text-[0.72rem] text-silver">{s}</li>)}
                  </ul>
                  <p className="mt-5 border-t border-ice/10 pt-4 text-xs text-silver/70">Results: published only once verified with a client.</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Process */
export function Process() {
  return (
    <section id="process" className="section scroll-mt-20">
      <div className="container-x">
        <SectionHead eyebrow="Process" title={<>Six moves from <span className="text-cyan-grad">first call to growth.</span></>} />
        <ol className="relative mt-16 grid gap-px overflow-hidden rounded-[1.75rem] border border-ice/10 bg-ice/10 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.05} className="h-full">
              <li className="group h-full bg-void/80 p-8 backdrop-blur-md transition-colors hover:bg-night/90">
                <span className="font-display text-5xl text-transparent [-webkit-text-stroke:1px_rgba(117,223,255,0.45)] transition-colors group-hover:text-cyan/20">{s.n}</span>
                <h3 className="mt-6 font-display text-2xl">{s.title}</h3>
                <p className="mt-3 text-silver">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Growth OS dashboard preview */
const kpis = [
  { l: "Leads", v: "214", d: "+18%" },
  { l: "Ad ROAS", v: "3.4x", d: "+0.6" },
  { l: "AI chats", v: "1,092", d: "+31%" },
  { l: "AI visibility", v: "42/100", d: "+9" },
];
const activity = ["AI receptionist booked 3 consultations", "New blog article published and indexed", "Meta creative test B outperformed A", "12 leads synced to HubSpot", "Monthly report generated"];

export function GrowthOS() {
  const pts = [20, 28, 26, 38, 35, 46, 52, 49, 61, 66, 72, 80];
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${(i / (pts.length - 1)) * 100},${100 - p}`).join(" ");
  return (
    <section id="growth-os" className="section scroll-mt-20">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead eyebrow="Growth OS · coming July 2027" title={<>Every result, <span className="text-cyan-grad">one screen.</span></>} sub="Clients who can see results don’t wonder what they’re paying for. Growth OS brings leads, ads, rankings, AI visibility, chatbot conversations and this week’s work into one branded dashboard." />
        </div>
        <Reveal className="mt-14">
          <div className="glass-strong rounded-[1.75rem] p-4 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ice/10 pb-4">
              <div className="flex items-center gap-3"><Crown size={16} className="text-champagne" /><span className="font-display">Growth OS</span><span className="text-sm text-silver">/ Demo Clinic</span></div>
              <span className="sample-tag">Sample data · not client performance</span>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {kpis.map((k) => (
                <div key={k.l} className="rounded-2xl border border-ice/10 bg-void/50 p-4">
                  <p className="text-xs text-silver">{k.l}</p>
                  <p className="mt-2 font-display text-3xl">{k.v}</p>
                  <p className="mt-1 font-mono text-xs text-cyan">{k.d}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 grid gap-3 lg:grid-cols-3">
              <div className="rounded-2xl border border-ice/10 bg-void/50 p-5 lg:col-span-2">
                <p className="text-xs text-silver">Leads · last 12 weeks</p>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="mt-4 h-48 w-full overflow-visible">
                  <defs>
                    <linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#00d9ff" stopOpacity="0.35" /><stop offset="1" stopColor="#00d9ff" stopOpacity="0" /></linearGradient>
                  </defs>
                  {[25, 50, 75].map((y) => <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="rgba(117,223,255,0.08)" strokeWidth="0.3" />)}
                  <path d={`${path} L100,100 L0,100 Z`} fill="url(#area)" />
                  <motion.path d={path} fill="none" stroke="#00d9ff" strokeWidth="0.8" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2 }} style={{ filter: "drop-shadow(0 0 4px #00d9ff)" }} />
                </svg>
              </div>
              <div className="rounded-2xl border border-ice/10 bg-void/50 p-5">
                <p className="text-xs text-silver">This week</p>
                <ul className="mt-4 space-y-3">
                  {activity.map((a, i) => (
                    <li key={a} className="flex gap-3 text-sm"><span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${i === 0 ? "bg-cyan shadow-[0_0_8px_#00d9ff]" : "bg-ice/30"}`} />{a}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Pricing */
export function Pricing() {
  const [tab, setTab] = useState<"projects" | "retainers">("projects");
  const rows = tab === "projects" ? oneTime : retainers;
  return (
    <section id="pricing" className="section scroll-mt-20">
      <div className="container-x">
        <SectionHead align="center" eyebrow="Pricing" title={<>Clear starting prices. <span className="font-serif italic text-champagne">Royal</span> results.</>} sub="Every proposal comes with three options. Packages are customisable, and final pricing depends on your scope." />
        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div className={`relative flex h-full flex-col rounded-[1.75rem] p-8 ${t.highlight ? "glass-strong border-cyan/40 shadow-[0_30px_90px_-30px_rgba(0,217,255,0.55)] lg:-translate-y-4" : "glass"}`}>
                {t.highlight && <span className="absolute -top-3 left-8 rounded-full bg-cyan px-3 py-1 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-void">Recommended</span>}
                <p className={`font-serif text-lg tracking-[0.25em] ${t.name === "Royal" ? "text-champagne" : "text-snow"}`}>{t.name.toUpperCase()}</p>
                <p className="mt-2 text-sm text-silver">{t.for}</p>
                <p className="mt-8 font-display text-4xl">{t.price}</p>
                <p className="text-sm text-silver">{t.cadence}</p>
                <ul className="mt-8 space-y-3">
                  {t.features.map((f) => <li key={f} className="flex gap-3 text-sm"><Check size={16} className="mt-0.5 shrink-0 text-cyan" />{f}</li>)}
                </ul>
                <a href="#contact" className={`mt-10 justify-center ${t.highlight ? "btn-primary" : t.name === "Royal" ? "btn-gold" : "btn-ghost"}`}>{t.cta}</a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 overflow-x-auto rounded-[1.5rem] border border-ice/10 bg-void/60 backdrop-blur-md">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">Package comparison</caption>
            <thead>
              <tr className="border-b border-ice/10 text-silver">
                <th className="p-4 font-normal">Compare</th>
                {tiers.map((t) => <th key={t.name} className="p-4 font-serif tracking-[0.2em] text-snow">{t.name.toUpperCase()}</th>)}
              </tr>
            </thead>
            <tbody>
              {tierCompare.map((r) => (
                <tr key={r.feature} className="border-b border-ice/5 last:border-0">
                  <td className="p-4 text-silver">{r.feature}</td>
                  {r.values.map((v, i) => <td key={i} className={`p-4 ${v === "✓" ? "text-cyan" : "text-snow/90"}`}>{v}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <div className="mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h3 className="font-display text-3xl">Or pick exactly what you need</h3>
            <div className="flex rounded-full border border-ice/15 p-1" role="tablist">
              {(["projects", "retainers"] as const).map((k) => (
                <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`rounded-full px-5 py-2 text-sm capitalize transition ${tab === k ? "bg-cyan text-void" : "text-silver hover:text-snow"}`}>
                  {k === "projects" ? "One-time projects" : "Monthly retainers"}
                </button>
              ))}
            </div>
          </div>
          <ul className="mt-8 divide-y divide-ice/10 border-y border-ice/10">
            {rows.map((r) => (
              <li key={r.name} className="grid gap-2 py-5 md:grid-cols-12 md:items-center">
                <span className="font-display text-xl md:col-span-4">{r.name}</span>
                <span className="text-sm text-silver md:col-span-5">{r.desc}</span>
                <span className="font-display text-lg text-gold-grad md:col-span-3 md:text-right">{r.price}{tab === "retainers" && !r.price.includes("%") ? " /mo" : ""}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-champagne/30 p-6 sm:flex-row sm:items-center">
            <p className="text-silver"><span className="text-snow">Need something custom?</span> Start with a 30-day paid pilot with one clear goal. It rolls into a retainer if we hit it.</p>
            <a href="#contact" className="btn-gold shrink-0">Get a custom quote</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Roadmap */
export function Roadmap() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHead eyebrow="2027 product roadmap" title={<>An agency that <span className="text-cyan-grad">ships products.</span></>} sub="These are our build targets for 2027, not products we claim are already live." />
        <ol className="mt-14 grid gap-4 md:grid-cols-5">
          {roadmapProducts.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06}>
              <li className="relative h-full border-t border-ice/20 pt-6">
                <span className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-cyan shadow-[0_0_12px_#00d9ff]" />
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-champagne">{p.when}</p>
                <h3 className="mt-3 font-display text-xl">{p.name}</h3>
                <p className="mt-2 text-sm text-silver">{p.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- About + team */
const roles = ["CEO · Sales & Growth", "Head of Web & Brand", "Head of Performance", "Head of AI & Automation", "Head of Content & Social"];
const pillars = [
  ["Mission", "Give ambitious small and mid-sized businesses the intelligent systems that used to be reserved for big companies."],
  ["Vision", "Become the AI growth partner international businesses trust to build, automate and scale."],
  ["Philosophy", "We build. AI does the boring part. You grow. Humans stay on strategy, creativity and relationships."],
  ["Approach", "One team, one system, honest numbers. Outcomes are stated as ranges and nothing is promised that we can’t verify."],
];

export function About() {
  return (
    <section id="about" className="section scroll-mt-20">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHead eyebrow="About ThronZ Digital" title={<>A young team from Pakistan, <span className="font-serif italic text-champagne">building for the world.</span></>} />
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-silver">
                ThronZ Digital is an ambitious AI-first digital agency built to help businesses compete in an increasingly intelligent digital economy. We bring creative strategy, technology, marketing and automation together so businesses can build stronger digital foundations and scale more intelligently.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-silver">The name is <em className="font-serif not-italic text-champagne">throne</em>, spelled for a new generation: we build the systems that put our clients on top of their market.</p>
            </Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {pillars.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.06} className="glass rounded-2xl p-6">
                <p className="eyebrow">{t}</p>
                <p className="mt-3 text-snow/90">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-20">
          <div className="flex items-center gap-3"><Users size={18} className="text-cyan" /><h3 className="font-display text-2xl">The founding team</h3></div>
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">
            {roles.map((r, i) => (
              <Reveal key={r} delay={i * 0.05}>
                <li className="glass group rounded-2xl p-4">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-gradient-to-b from-royal to-void">
                    <svg viewBox="0 0 100 125" className="absolute inset-x-0 bottom-0 w-full text-ice/15" aria-hidden="true"><circle cx="50" cy="48" r="20" fill="currentColor" /><path d="M10 125c4-30 20-42 40-42s36 12 40 42z" fill="currentColor" /></svg>
                  </div>
                  <p className="mt-4 font-display">Name coming soon</p>
                  <p className="mt-1 text-xs text-silver">{r}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Testimonials (reusable, real only) */
export type Testimonial = { quote: string; name: string; role: string; company: string };
/** Add only real, approved testimonials here. */
export const testimonials: Testimonial[] = [];

export function Testimonials({ items = testimonials }: { items?: Testimonial[] }) {
  return (
    <section className="section !py-24">
      <div className="container-x">
        <p className="eyebrow">[ Client voices ]</p>
        {items.length === 0 ? (
          <Reveal className="mt-8 rounded-[1.75rem] border border-dashed border-ice/20 p-10 text-center md:p-16">
            <p className="font-serif text-2xl italic text-champagne md:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>“Our first client stories are being written.”</p>
            <p className="mx-auto mt-4 max-w-lg text-silver">We only publish real testimonials, with the client’s approval. Want to be one of the first? Early partners get our full attention.</p>
          </Reveal>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {items.map((t) => (
              <figure key={t.name} className="glass rounded-[1.75rem] p-8">
                <blockquote className="text-xl">“{t.quote}”</blockquote>
                <figcaption className="mt-6 text-sm text-silver">{t.name} · {t.role}, {t.company}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- FAQ */
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <section id="faq" className="section scroll-mt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4"><SectionHead eyebrow="FAQ" title={<>Straight <span className="text-cyan-grad">answers.</span></>} /></div>
        <ul className="lg:col-span-8">
          {faqs.map((f, i) => (
            <li key={f.q} className="border-b border-ice/10">
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                <span className="font-display text-xl md:text-2xl">{f.q}</span>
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

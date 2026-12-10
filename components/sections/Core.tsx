"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Globe, Gem, Clapperboard, Target, Search, Cpu, Check } from "lucide-react";
import { Reveal, SectionHead } from "@/components/ui/Reveal";
import { services, tools } from "@/lib/content";

/* ---------------------------------------------------------------- Marquee */
export function Marquee() {
  const row = [...tools, ...tools];
  return (
    <section aria-label="Platforms we build with" className="relative border-y border-ice/10 bg-void/50 py-7 backdrop-blur-sm">
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <ul className="flex w-max animate-marquee gap-14 pr-14">
          {row.map((t, i) => (
            <li key={i} className="flex items-center gap-14 whitespace-nowrap font-display text-xl text-silver/70">
              {t}
              <span className="h-1 w-1 rounded-full bg-cyan/60" />
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-4 text-center font-mono text-[0.6rem] uppercase tracking-[0.2em] text-silver/50">Platforms we build with · not partnerships or certifications</p>
    </section>
  );
}

/* ---------------------------------------------------------------- Problem */
const problems = [
  ["Lost leads", "Every enquiry captured, tagged and routed"],
  ["Slow response times", "AI replies in seconds, day or night"],
  ["Weak digital presence", "A brand and website that earn trust"],
  ["Poor website conversions", "Pages built around one clear action"],
  ["Inefficient marketing", "Campaigns measured, tested and refined"],
  ["Repetitive manual work", "Follow-ups and reports on autopilot"],
  ["Disconnected systems", "Website, CRM, ads and AI talking to each other"],
];

export function Problem() {
  return (
    <section className="section">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHead
              eyebrow="The problem"
              title={
                <>
                  Your business is working hard. <span className="text-cyan-grad">Your systems should work harder.</span>
                </>
              }
              sub="Most growing businesses don’t have a marketing problem. They have a systems problem: leads leak between tools, replies come too late and the team spends its day on busywork."
            />
            <p className="mt-8 font-serif text-sm tracking-[0.2em] text-champagne">LESS BUSYWORK. MORE BUSINESS.</p>
          </div>
        </div>
        <ol className="lg:col-span-7">
          {problems.map(([p, s], i) => (
            <Reveal key={p} delay={i * 0.04}>
              <li className="group grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-ice/10 py-6 md:grid-cols-[3rem_1fr_1fr]">
                <span className="font-mono text-xs text-silver/60">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-2xl text-snow/40 line-through decoration-cyan/60 decoration-1 transition-colors group-hover:text-snow/70 md:text-3xl">{p}</span>
                <span className="col-start-2 flex items-center gap-2 text-ice md:col-start-3">
                  <Check size={16} className="shrink-0 text-cyan" /> {s}
                </span>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Services bento */
const icons: Record<string, React.ElementType> = { web: Globe, brand: Gem, social: Clapperboard, ppc: Target, seo: Search, ai: Cpu };
const layout: Record<string, string> = {
  web: "md:col-span-4 md:row-span-2",
  ai: "md:col-span-2 md:row-span-2",
  brand: "md:col-span-2",
  social: "md:col-span-2",
  ppc: "md:col-span-2",
  seo: "md:col-span-6",
};

export function Services() {
  const order = ["web", "ai", "brand", "social", "ppc", "seo"];
  return (
    <section id="services" className="section scroll-mt-20">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHead
            eyebrow="Solutions"
            title={
              <>
                One team. <span className="font-serif italic text-champagne">Every</span> growth system.
              </>
            }
            sub="Website, brand, content, SEO, ads and intelligent automation, built to work as one."
          />
          <a href="#pricing" className="btn-ghost w-fit">See pricing <ArrowUpRight size={14} /></a>
        </div>
        <div className="mt-16 grid auto-rows-[minmax(230px,auto)] gap-4 md:grid-cols-6">
          {order.map((id, i) => {
            const s = services.find((x) => x.id === id)!;
            return <ServiceTile key={id} s={s} className={layout[id]} delay={i * 0.06} />;
          })}
        </div>
      </div>
    </section>
  );
}

function ServiceTile({ s, className, delay }: { s: (typeof services)[number]; className: string; delay: number }) {
  const Icon = icons[s.id];
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current!.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Reveal delay={delay} className={`${className}`}>
      <div
        ref={ref}
        onPointerMove={onMove}
        className="glass group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-7 transition-colors duration-500 hover:border-cyan/40"
        style={{ backgroundImage: "radial-gradient(400px circle at var(--mx,50%) var(--my,50%), rgba(0,217,255,0.10), transparent 60%)" }}
      >
        <div className="flex items-start justify-between">
          <span className="grid h-12 w-12 place-items-center rounded-2xl border border-ice/20 bg-void/50 text-cyan">
            <Icon size={20} />
          </span>
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-champagne/80">{s.from}</span>
        </div>
        <TileVisual id={s.id} />
        <h3 className="mt-6 font-display text-2xl text-snow md:text-3xl">{s.title}</h3>
        <p className="mt-3 max-w-xl text-silver">{s.short}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {s.items.map((it) => (
            <li key={it} className="rounded-full border border-ice/12 bg-void/40 px-2.5 py-1 text-[0.72rem] text-silver">{it}</li>
          ))}
        </ul>
        {s.note && <p className="mt-4 text-xs text-ice/80">{s.note}</p>}
        <a href={`#contact`} data-service={s.title} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm text-snow transition-colors group-hover:text-cyan">
          Talk about {s.title.split(" ")[0].toLowerCase()} <ArrowUpRight size={14} />
        </a>
      </div>
    </Reveal>
  );
}

function TileVisual({ id }: { id: string }) {
  if (id === "web")
    return (
      <div className="mt-6 hidden overflow-hidden rounded-2xl border border-ice/15 bg-void/60 md:block">
        <div className="flex gap-1.5 border-b border-ice/10 px-4 py-2.5">
          {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-ice/25" />)}
          <span className="ml-3 h-2 w-40 rounded bg-ice/10" />
        </div>
        <div className="grid grid-cols-5 gap-3 p-5">
          <div className="col-span-3 space-y-2.5">
            <div className="h-4 w-4/5 rounded bg-snow/70" />
            <div className="h-4 w-3/5 rounded bg-snow/40" />
            <div className="h-2 w-full rounded bg-ice/15" />
            <div className="h-2 w-5/6 rounded bg-ice/15" />
            <div className="mt-4 h-7 w-28 rounded-full bg-cyan/70" />
          </div>
          <div className="col-span-2 rounded-xl bg-gradient-to-br from-royal to-cyan/30" />
        </div>
      </div>
    );
  if (id === "ai")
    return (
      <div className="mt-6 space-y-2 text-[0.78rem]">
        <p className="ml-auto w-fit rounded-2xl rounded-br-sm bg-white/10 px-3 py-2">Can I book for Friday?</p>
        <p className="w-fit rounded-2xl rounded-bl-sm bg-cyan/15 px-3 py-2 text-ice">Friday 3 pm is free. Shall I lock it in?</p>
        <p className="ml-auto w-fit rounded-2xl rounded-br-sm bg-white/10 px-3 py-2">Yes please</p>
        <p className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-cyan"><span className="h-1.5 w-1.5 rounded-full bg-cyan" /> booked · CRM updated</p>
      </div>
    );
  if (id === "seo")
    return (
      <div className="mt-6 flex flex-wrap gap-2">
        {["Google", "Bing", "ChatGPT", "Claude", "Perplexity", "Gemini"].map((e) => (
          <span key={e} className="rounded-full border border-cyan/25 bg-cyan/5 px-3 py-1 font-mono text-[0.68rem] tracking-wide text-ice">{e}</span>
        ))}
      </div>
    );
  return null;
}

/* ---------------------------------------------------------------- AI in action */
const flow = ["Enquiry arrives", "AI replies instantly", "Lead qualified", "Appointment booked", "Follow-up sent", "CRM + team notified"];
const demoChat: [("in" | "out"), string][] = [
  ["in", "Hi, I own a dental clinic and need more appointments."],
  ["out", "That’s something we can help with. Are most enquiries coming through your website, phone calls or social media?"],
  ["in", "Mostly phone calls and Instagram."],
  ["out", "Understood. An AI receptionist could answer those 24/7, qualify new patients and book them in. Do you have online booking today?"],
];

export function AIAction() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-120px" });
  const [step, setStep] = useState(0);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const a = setInterval(() => setStep((s) => (s + 1) % flow.length), 1400);
    const b = setInterval(() => setShown((s) => (s >= demoChat.length + 2 ? 0 : s + 1)), 1700);
    return () => { clearInterval(a); clearInterval(b); };
  }, [inView]);

  return (
    <section id="ai" className="section scroll-mt-20">
      <div className="container-x">
        <SectionHead
          eyebrow="AI in action"
          title={
            <>
              Marketing gets attention. <span className="text-cyan-grad">AI turns attention into action.</span>
            </>
          }
          sub="Your competition is still answering emails manually. Here’s what happens when a lead reaches a ThronZ Digital system."
        />
        <div ref={ref} className="mt-16 grid gap-6 lg:grid-cols-2">
          <Reveal className="glass rounded-[1.75rem] p-7">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ice">Lead workflow</p>
              <span className="sample-tag">Illustration</span>
            </div>
            <ol className="relative mt-8 space-y-1">
              <span className="absolute bottom-4 left-[15px] top-4 w-px bg-ice/15" />
              {flow.map((f, i) => (
                <li key={f} className="relative flex items-center gap-4 py-2.5">
                  <span className={`relative z-10 grid h-8 w-8 place-items-center rounded-full border font-mono text-[0.65rem] transition-all duration-500 ${i <= step ? "border-cyan bg-cyan/15 text-cyan shadow-[0_0_16px_-2px_#00d9ff]" : "border-ice/20 bg-void text-silver"}`}>
                    {i + 1}
                  </span>
                  <span className={`text-lg transition-colors duration-500 ${i <= step ? "text-snow" : "text-silver/60"}`}>{f}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={0.1} className="glass flex flex-col rounded-[1.75rem] p-7">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ice">ThronZ AI · conversation</p>
              <span className="sample-tag">Simulated demo</span>
            </div>
            <div className="mt-6 flex min-h-[300px] flex-col gap-3">
              {demoChat.slice(0, Math.min(shown, demoChat.length)).map(([who, text], i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-[0.92rem] ${who === "in" ? "ml-auto rounded-br-sm bg-white/10" : "rounded-bl-sm border border-cyan/20 bg-cyan/10 text-ice"}`}
                >
                  {text}
                </motion.p>
              ))}
              {shown < demoChat.length && shown > 0 && demoChat[shown][0] === "out" && (
                <span className="flex w-fit gap-1 rounded-2xl bg-cyan/10 px-4 py-3">
                  {[0, 1, 2].map((d) => <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan" style={{ animationDelay: `${d * 0.15}s` }} />)}
                </span>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Big numbers (commitments, not results) */
const commitments = [
  { v: 60, suffix: "s", label: "Target first response to every lead with AI follow-up" },
  { v: 24, suffix: "/7", label: "Receptionist availability across chat, DMs and voice" },
  { v: 48, suffix: "h", label: "Target launch time for a templated AI receptionist" },
  { v: 7, suffix: " days", label: "Landing page sprint, from brief to live" },
];

export function Commitments() {
  return (
    <section className="section !py-24">
      <div className="container-x">
        <p className="eyebrow">[ How we operate ]</p>
        <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.08} className="border-t border-ice/15 pt-6">
              <Counter to={c.v} suffix={c.suffix} />
              <div className="mt-4 h-px w-full bg-ice/10"><div className="h-px w-2/3 bg-cyan shadow-[0_0_10px_#00d9ff]" /></div>
              <p className="mt-4 text-sm text-silver">{c.label}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-silver/50">Service standards and targets, not client results.</p>
      </div>
    </section>
  );
}

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 1400);
      setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref} className="font-display text-6xl font-medium text-snow md:text-7xl">
      {n}
      <span className="text-gold-grad">{suffix}</span>
    </span>
  );
}

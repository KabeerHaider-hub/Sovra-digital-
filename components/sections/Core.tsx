"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Globe, Gem, Clapperboard, Target, Search, Cpu, Check } from "lucide-react";
import { Reveal, SectionHead } from "@/components/ui/Reveal";
import { tools } from "@/lib/content";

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
        <div ref={ref} className="mt-10 grid gap-6 md:mt-14 lg:grid-cols-2 [&>*]:min-w-0">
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


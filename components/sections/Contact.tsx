"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { Reveal, SectionHead } from "@/components/ui/Reveal";
import { brand } from "@/lib/content";
import { services } from "@/lib/services";

const budgets = ["Under $1,000", "$1,000 – $3,000", "$3,000 – $5,000", "$5,000+ / month", "Not sure yet"];

export function Contact() {
  const [state, setState] = useState<{ status: "idle" | "sending" | "ok" | "error"; msg?: string; cal?: string | null }>({ status: "idle" });
  const [picked, setPicked] = useState<string[]>([]);
  const [pkg, setPkg] = useState("");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const svc = q.get("service");
    if (svc && services.some((s) => s.title === svc)) setPicked([svc]);
    setPkg(q.get("package") ?? "");
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ source: "contact", ...Object.fromEntries(fd.entries()), services: picked }),
      });
      const data = await res.json();
      if (data.ok) setState({ status: "ok", cal: data.calLink });
      else setState({ status: "error", msg: data.error });
    } catch {
      setState({ status: "error", msg: "Network error. Please try again." });
    }
  }

  return (
    <section id="contact" className="section scroll-mt-20">
      <div className="container-x grid gap-10 lg:gap-14 lg:grid-cols-12 [&>*]:min-w-0">
        <div className="lg:col-span-5">
          <SectionHead eyebrow="Book a call" title={<>Let’s talk about your <span className="text-cyan-grad">next growth move.</span></>} sub="Tell us where you are and where you want to be. We reply within one business day with next steps and a clear quote." />
          <Reveal delay={0.1} className="mt-10 space-y-4 text-sm text-silver">
            <p>Prefer email? <span className="text-snow">{brand.email}</span> <span className="text-silver/60">(placeholder)</span></p>
            <Link href="/audit" className="btn-ghost">Or run the free AI audit first <ArrowUpRight size={14} /></Link>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-7">
          {state.status === "ok" ? (
            <div className="glass-strong rounded-[1.75rem] p-10 text-center">
              <CheckCircle2 className="mx-auto text-cyan" size={40} />
              <h3 className="mt-5 font-display text-3xl">Received. We’ll be in touch.</h3>
              <p className="mt-3 text-silver">Your details reached our team. Expect a reply within one business day.</p>
              {state.cal && <a href={state.cal} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">Pick a call time now <ArrowUpRight size={16} /></a>}
            </div>
          ) : (
            <form onSubmit={submit} className="glass-strong grid gap-4 rounded-[1.75rem] p-6 md:grid-cols-2 md:p-8">
              <input type="hidden" name="package" value={pkg} />
              <input type="text" name="company_website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <Field label="Full name" name="name" required />
              <Field label="Business email" name="email" type="email" required />
              <Field label="Company" name="company" />
              <Field label="Website" name="website" placeholder="https://" />
              <Field label="Phone / WhatsApp" name="phone" type="tel" />
              <label className="text-sm text-silver">
                Budget range
                <select name="budget" className="field mt-1.5" defaultValue="">
                  <option value="" disabled>Select…</option>
                  {budgets.map((b) => <option key={b}>{b}</option>)}
                </select>
              </label>
              <fieldset className="md:col-span-2">
                <legend className="text-sm text-silver">Services you need</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {services.map((s) => s.title).map((s) => {
                    const on = picked.includes(s);
                    return (
                      <button type="button" key={s} aria-pressed={on} onClick={() => setPicked((p) => (on ? p.filter((x) => x !== s) : [...p, s]))} className={`rounded-full border px-3.5 py-1.5 text-xs transition ${on ? "border-cyan bg-cyan/15 text-snow" : "border-ice/15 text-silver hover:border-ice/40"}`}>
                        {s}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <label className="text-sm text-silver md:col-span-2">
                Tell us about your project
                <textarea name="goals" rows={4} maxLength={3000} className="field mt-1.5 resize-none" placeholder={pkg ? `Interested in the ${pkg} package. Tell us about your project…` : "What do you want to build or improve? Timeline, target market, links…"} />
              </label>
              {state.status === "error" && (
                <p role="alert" className="flex items-start gap-2 rounded-xl border border-champagne/30 bg-champagne/5 p-3 text-sm text-champagne md:col-span-2"><AlertTriangle size={16} className="mt-0.5 shrink-0" />{state.msg}</p>
              )}
              <div className="flex flex-col items-start gap-3 md:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-silver/70">By sending you agree to our <Link href="/privacy" className="underline">privacy policy</Link>.</p>
                <button disabled={state.status === "sending"} className="btn-primary disabled:opacity-60">
                  {state.status === "sending" ? <><Loader2 size={16} className="animate-spin" /> Sending</> : <>Let’s talk growth <ArrowUpRight size={16} /></>}
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required, placeholder }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <label className="text-sm text-silver">
      {label}{required && <span className="text-cyan"> *</span>}
      <input name={name} type={type} required={required} placeholder={placeholder} maxLength={300} className="field mt-1.5" />
    </label>
  );
}

export function FinalCTA() {
  return (
    <section className="section !pb-24 text-center md:!pb-32">
      <div className="container-x">
        <Reveal>
          <p className="font-serif text-sm tracking-[0.35em] text-champagne">BUILD SMARTER · MOVE FASTER · RULE YOUR MARKET</p>
          <h2 className="mx-auto mt-8 max-w-5xl font-display text-5xl font-medium leading-[0.98] md:text-8xl">
            Ready to build something <span className="text-cyan-grad">smarter?</span>
          </h2>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <a href="/contact" className="btn-primary">Let’s talk growth <ArrowUpRight size={16} /></a>
            <Link href="/audit" className="btn-gold">Free AI audit</Link>
          </div>
          <p className="mt-10 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-silver/60">THRONZ HQ · construction complete at the footer</p>
        </Reveal>
      </div>
    </section>
  );
}

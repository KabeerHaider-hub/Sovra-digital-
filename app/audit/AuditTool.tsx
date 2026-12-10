"use client";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, AlertTriangle, MinusCircle, XCircle, Loader2, Printer, Sparkles, Mail } from "lucide-react";
import type { AuditReport, CheckStatus } from "@/lib/audit/analyze";
import { ScoreRing } from "@/components/sections/Products";

const stages = ["Website performance", "Technical SEO", "On-page SEO", "Mobile friendliness", "Conversion experience", "Contact accessibility", "Chat & booking", "Reviews & reputation", "Ads & tracking", "AI search visibility"];

export default function AuditTool() {
  const params = useSearchParams();
  const [url, setUrl] = useState(params.get("url") || "");
  const [status, setStatus] = useState<"idle" | "running" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [report, setReport] = useState<AuditReport | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [stage, setStage] = useState(0);
  const started = useRef(false);

  async function run(target: string) {
    if (!target.trim()) return;
    setStatus("running");
    setError("");
    setReport(null);
    setStage(0);
    const timer = setInterval(() => setStage((s) => Math.min(stages.length - 1, s + 1)), 700);
    try {
      const res = await fetch("/api/audit", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ url: target }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "The audit failed.");
      setReport(data.report);
      setSummary(data.aiSummary);
      setStatus("done");
    } catch (e) {
      setError(e instanceof Error ? e.message : "The audit failed.");
      setStatus("error");
    } finally {
      clearInterval(timer);
    }
  }

  useEffect(() => {
    const u = params.get("url");
    if (u && !started.current) {
      started.current = true;
      run(u);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="relative px-5 pb-32 pt-36 md:px-10">
      <div className="container-x">
        <div className="no-print max-w-3xl">
          <p className="eyebrow">[ THRONZ AI Audit · free ]</p>
          <h1 className="mt-5 font-display text-4xl font-medium leading-[1.02] md:text-6xl">
            Your website is telling a story. <span className="text-cyan-grad">Let’s see what it’s costing you.</span>
          </h1>
          <p className="mt-6 text-lg text-silver">Enter your website URL and discover the opportunities hiding inside your digital presence.</p>
          <form onSubmit={(e) => { e.preventDefault(); run(url); }} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="audit-url" className="sr-only">Website URL</label>
            <input id="audit-url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="yourbusiness.com" required maxLength={2048} className="field !rounded-full !px-5 sm:flex-1" />
            <button disabled={status === "running"} className="btn-primary justify-center disabled:opacity-60">
              {status === "running" ? <><Loader2 size={16} className="animate-spin" /> Auditing</> : <>Run audit <ArrowUpRight size={16} /></>}
            </button>
          </form>
          <p className="mt-3 text-xs text-silver/70">We fetch your public homepage, robots.txt, sitemap and llms.txt, and run checks on what we find. Anything we can’t measure is marked “not measured”.</p>
        </div>

        <AnimatePresence mode="wait">
          {status === "running" && (
            <motion.div key="run" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="glass mt-14 max-w-3xl rounded-[1.75rem] p-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-ice">Inspecting {url}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {stages.map((s, i) => (
                  <li key={s} className="flex items-center gap-3 text-sm">
                    {i < stage ? <CheckCircle2 size={16} className="text-cyan" /> : i === stage ? <Loader2 size={16} className="animate-spin text-ice" /> : <span className="h-4 w-4 rounded-full border border-ice/20" />}
                    <span className={i <= stage ? "text-snow" : "text-silver/60"}>{s}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
          {status === "error" && (
            <motion.p key="err" role="alert" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-10 flex max-w-3xl items-start gap-3 rounded-2xl border border-champagne/30 bg-champagne/5 p-5 text-champagne">
              <AlertTriangle size={18} className="mt-0.5 shrink-0" /> {error}
            </motion.p>
          )}
          {status === "done" && report && <Report key="rep" report={report} summary={summary} />}
        </AnimatePresence>
      </div>
    </section>
  );
}

const icon: Record<CheckStatus, React.ReactNode> = {
  pass: <CheckCircle2 size={15} className="shrink-0 text-cyan" />,
  warn: <AlertTriangle size={15} className="shrink-0 text-champagne" />,
  fail: <XCircle size={15} className="shrink-0 text-[#ff7a8a]" />,
  na: <MinusCircle size={15} className="shrink-0 text-silver/60" />,
};

function Report({ report, summary }: { report: AuditReport; summary: string | null }) {
  const [score, setScore] = useState(0);
  useEffect(() => { const t = setTimeout(() => setScore(report.overall), 100); return () => clearTimeout(t); }, [report.overall]);
  const host = new URL(report.finalUrl).hostname;
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="print-area mt-14 space-y-6">
      <div className="glass-strong grid gap-8 rounded-[1.75rem] p-7 md:grid-cols-[auto_1fr_auto] md:items-center md:p-10">
        <ScoreRing score={score} size={150} />
        <div>
          <p className="eyebrow">THRONZ AI Audit report</p>
          <h2 className="mt-2 font-display text-3xl md:text-4xl">{host}</h2>
          <p className="mt-2 text-sm text-silver">Checked {new Date(report.fetchedAt).toLocaleString()} · {report.categories.filter((c) => c.score !== null).length} of 10 categories measured</p>
          {!report.pagespeed.measured && <p className="mt-2 text-xs text-silver/70">{report.pagespeed.note}</p>}
        </div>
        <button onClick={() => window.print()} className="btn-ghost no-print h-fit"><Printer size={14} /> Save as PDF</button>
      </div>

      {summary && (
        <div className="rounded-2xl border border-cyan/20 bg-cyan/5 p-6">
          <p className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ice"><Sparkles size={13} /> AI-generated summary of the measured results</p>
          <p className="mt-3 text-snow/90">{summary}</p>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="glass rounded-[1.75rem] p-7 lg:col-span-2">
          <p className="eyebrow">Your 3 free recommendations</p>
          <ol className="mt-6 space-y-5">
            {report.recommendations.length === 0 && <li className="text-silver">No major issues found in what we could measure. Nice work.</li>}
            {report.recommendations.map((r, i) => (
              <li key={i} className="flex gap-5">
                <span className="font-display text-3xl text-gold-grad">0{i + 1}</span>
                <div>
                  <p className="font-display text-xl">{r.title}</p>
                  <p className="mt-1 text-sm text-silver">Evidence · {r.why}</p>
                  <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ice">{r.category} · we can help with {r.service}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-xs text-silver/60">Recommendations are rule-based, from the checks below.</p>
        </div>
        <ReportCapture report={report} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {report.categories.map((c) => (
          <details key={c.id} className="glass group rounded-2xl p-5" open={c.score !== null && c.score < 50}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
              <span className="font-display text-lg">{c.name}</span>
              <span className="flex items-center gap-3">
                <span className="hidden h-[3px] w-24 rounded bg-ice/10 sm:block"><span className="block h-full rounded bg-cyan" style={{ width: `${c.score ?? 0}%` }} /></span>
                <span className="w-24 text-right font-mono text-sm">{c.score === null ? "not measured" : `${c.score}/100`}</span>
              </span>
            </summary>
            {c.note && <p className="mt-3 text-xs text-silver/70">{c.note}</p>}
            <ul className="mt-4 space-y-2.5">
              {c.checks.map((k) => (
                <li key={k.id} className="flex gap-2.5 text-sm">
                  {icon[k.status]}
                  <span><span className="text-snow">{k.label}</span> <span className="text-silver">· {k.status === "na" ? "not measured" : k.detail}</span></span>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>

      {(report.strengths.length > 0 || report.opportunities.length > 0) && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="glass rounded-2xl p-6">
            <p className="eyebrow">Strengths</p>
            <ul className="mt-4 space-y-2 text-sm text-silver">{report.strengths.map((s) => <li key={s} className="flex gap-2"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-cyan" />{s}</li>)}</ul>
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="eyebrow">Growth opportunities</p>
            <ul className="mt-4 space-y-2 text-sm text-silver">{report.opportunities.length ? report.opportunities.map((s) => <li key={s}>→ {s}</li>) : <li>No category scored below 60.</li>}</ul>
            <a href="/#contact" className="btn-primary no-print mt-6">Book a call about this <ArrowUpRight size={14} /></a>
          </div>
        </div>
      )}
    </motion.div>
  );
}

function ReportCapture({ report }: { report: AuditReport }) {
  const [s, setS] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget).entries());
    setS("sending");
    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ source: "audit", ...fd, website: report.finalUrl, meta: { overall: report.overall, categories: report.categories.map((c) => ({ name: c.name, score: c.score })), issues: report.issues } }),
      });
      const d = await r.json();
      if (d.ok) setS("ok");
      else { setMsg(d.error); setS("err"); }
    } catch { setMsg("Network error."); setS("err"); }
  }
  return (
    <div className="glass no-print rounded-[1.75rem] p-7">
      <p className="eyebrow">Full report</p>
      {s === "ok" ? (
        <p className="mt-5 flex gap-2 text-snow"><CheckCircle2 className="shrink-0 text-cyan" size={18} /> Got it. Our team will send your detailed report and a short walkthrough of the biggest wins.</p>
      ) : (
        <form onSubmit={submit} className="mt-4 space-y-3">
          <p className="text-sm text-silver">Get the detailed report with a prioritised action plan, reviewed by a human.</p>
          <input type="text" name="company_website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <input name="name" placeholder="Your name" className="field" maxLength={120} />
          <input name="email" type="email" required placeholder="Business email" className="field" maxLength={254} />
          {s === "err" && <p className="text-xs text-champagne">{msg}</p>}
          <button disabled={s === "sending"} className="btn-gold w-full justify-center">{s === "sending" ? <Loader2 size={14} className="animate-spin" /> : <><Mail size={14} /> Send my full report</>}</button>
        </form>
      )}
    </div>
  );
}

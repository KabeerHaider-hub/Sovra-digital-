"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, X, Send, RotateCcw, UserRound, ArrowUpRight, Loader2 } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string; action?: "lead_form" | "audit" };
const STORE = "thronz-chat-v1";
const greeting: Msg = { role: "assistant", content: "Hi, I’m the ThronZ AI Assistant. Tell me a little about your business and what you’d like to improve, and I’ll point you to the right solution." };
const starters = ["I run a dental clinic", "How much does a website cost?", "What is Royal Receptionist?", "Run a free AI audit"];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([greeting]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<"ai" | "knowledge-base" | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>(starters);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORE);
      if (saved) setMsgs(JSON.parse(saved));
    } catch {}
  }, []);
  useEffect(() => {
    try { sessionStorage.setItem(STORE, JSON.stringify(msgs.slice(-30))); } catch {}
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  async function send(text: string) {
    const content = text.trim().slice(0, 1500);
    if (!content || busy) return;
    const next = [...msgs, { role: "user" as const, content }];
    setMsgs(next);
    setInput("");
    setSuggestions([]);
    setBusy(true);
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: next.map(({ role, content }) => ({ role, content })) }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "error");
      setMode(data.mode);
      setMsgs((m) => [...m, { role: "assistant", content: data.reply, action: data.action }]);
      setSuggestions(data.suggestions || []);
    } catch (e) {
      setMsgs((m) => [...m, { role: "assistant", content: e instanceof Error && e.message !== "error" ? e.message : "Sorry, I couldn’t reply just now. Please try again, or use the Book a call form.", action: "lead_form" }]);
    } finally {
      setBusy(false);
    }
  }

  function restart() {
    setMsgs([greeting]);
    setSuggestions(starters);
    try { sessionStorage.removeItem(STORE); } catch {}
  }

  return (
    <div className="no-print">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="ThronZ AI Assistant"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: "spring", damping: 26, stiffness: 300 }}
            className="glass-strong fixed inset-x-2 bottom-2 z-[65] flex h-[min(640px,calc(100svh-1rem))] flex-col overflow-hidden rounded-[1.75rem] shadow-[0_30px_120px_-20px_rgba(0,217,255,0.5)] sm:inset-x-auto sm:bottom-24 sm:right-6 sm:h-[600px] sm:w-[400px]"
          >
            <header className="flex items-center gap-3 border-b border-ice/10 px-5 py-4">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-cyan/15 text-cyan shadow-[0_0_20px_-4px_#00d9ff]"><Bot size={18} /></span>
              <div className="flex-1">
                <p className="font-display text-[0.95rem] tracking-wide">ThronZ AI Assistant</p>
                <p className="text-[0.68rem] text-silver">
                  {mode === "knowledge-base" ? "Knowledge-base mode · scripted answers" : mode === "ai" ? "AI-powered · replies may be imperfect" : "Ask about services, pricing or AI"}
                </p>
              </div>
              <button onClick={restart} className="rounded-full p-2 text-silver hover:bg-white/5 hover:text-snow" aria-label="Restart conversation" title="Restart"><RotateCcw size={16} /></button>
              <button onClick={() => setOpen(false)} className="rounded-full p-2 text-silver hover:bg-white/5 hover:text-snow" aria-label="Close chat"><X size={18} /></button>
            </header>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-5" aria-live="polite">
              {msgs.map((m, i) => (
                <div key={i}>
                  <p className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[0.9rem] leading-relaxed ${m.role === "user" ? "ml-auto rounded-br-sm bg-white/10" : "rounded-bl-sm border border-cyan/15 bg-cyan/[0.07] text-snow/95"}`}>{m.content}</p>
                  {m.action === "audit" && (
                    <Link href="/audit" onClick={() => setOpen(false)} className="btn-ghost mt-2 !py-2 !text-[0.68rem]">Open the free AI audit <ArrowUpRight size={12} /></Link>
                  )}
                  {m.action === "lead_form" && i === msgs.length - 1 && <ChatLeadForm transcript={msgs} />}
                </div>
              ))}
              {busy && (
                <span className="flex w-fit gap-1 rounded-2xl bg-cyan/10 px-4 py-3" aria-label="Assistant is typing">
                  {[0, 1, 2].map((d) => <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan" style={{ animationDelay: `${d * 0.15}s` }} />)}
                </span>
              )}
            </div>

            {suggestions.length > 0 && (
              <div className="flex gap-2 overflow-x-auto px-4 pb-2">
                {suggestions.map((s) => (
                  <button key={s} onClick={() => send(s)} className="shrink-0 rounded-full border border-ice/20 px-3 py-1.5 text-xs text-ice hover:border-cyan hover:bg-cyan/10">{s}</button>
                ))}
              </div>
            )}

            <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex items-center gap-2 border-t border-ice/10 p-3">
              <label htmlFor="chat-input" className="sr-only">Message</label>
              <input id="chat-input" value={input} onChange={(e) => setInput(e.target.value)} maxLength={1500} placeholder="Type your message…" className="field !rounded-full !py-2.5" autoComplete="off" />
              <button disabled={busy || !input.trim()} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cyan text-void transition disabled:opacity-40" aria-label="Send"><Send size={16} /></button>
            </form>
            <p className="px-4 pb-3 text-center text-[0.6rem] text-silver/60">Chats are kept in this browser tab only. Don’t share sensitive information. <Link href="/privacy" className="underline">Privacy</Link></p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close ThronZ AI Assistant" : "Open ThronZ AI Assistant"}
        className={`fixed bottom-5 right-5 z-[64] grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-ice to-cyan text-void shadow-[0_0_40px_-6px_#00d9ff] transition-transform hover:scale-105 sm:bottom-6 sm:right-6 ${open ? "max-sm:hidden" : "animate-pulse-ring"}`}
      >
        {open ? <X size={22} /> : <Bot size={24} />}
      </button>
    </div>
  );
}

function ChatLeadForm({ transcript }: { transcript: Msg[] }) {
  const [s, setS] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget).entries());
    setS("sending");
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ source: "chat", ...fd, meta: { transcript: transcript.slice(-12).map((m) => `${m.role}: ${m.content}`) } }) });
      const d = await r.json();
      if (d.ok) setS("ok");
      else { setErr(d.error); setS("err"); }
    } catch { setErr("Network error."); setS("err"); }
  }
  if (s === "ok") return <p className="mt-2 flex items-center gap-2 text-xs text-cyan"><UserRound size={14} /> Sent to the team. We’ll reply within one business day.</p>;
  return (
    <form onSubmit={submit} className="mt-3 space-y-2 rounded-2xl border border-ice/15 bg-void/50 p-3">
      <p className="text-xs text-silver">Hand over to a human</p>
      <input type="text" name="company_website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <input name="name" placeholder="Your name" className="field !py-2 !text-sm" maxLength={120} />
      <input name="email" type="email" required placeholder="Email" className="field !py-2 !text-sm" maxLength={254} />
      <input name="company" placeholder="Business name (optional)" className="field !py-2 !text-sm" maxLength={160} />
      {s === "err" && <p className="text-xs text-champagne">{err}</p>}
      <button disabled={s === "sending"} className="btn-primary w-full justify-center !py-2.5">{s === "sending" ? <Loader2 size={14} className="animate-spin" /> : "Send to the team"}</button>
    </form>
  );
}

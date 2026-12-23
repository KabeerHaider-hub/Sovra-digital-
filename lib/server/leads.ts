import { promises as fs } from "fs";
import path from "path";

export type Lead = {
  source: "contact" | "chat" | "audit";
  name?: string;
  email: string;
  company?: string;
  website?: string;
  industry?: string;
  services?: string[];
  budget?: string;
  goals?: string;
  meta?: Record<string, unknown>;
};

const clip = (v: unknown, n = 500) => (typeof v === "string" ? v.trim().slice(0, n) : undefined);
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;

export function parseLead(body: unknown, source: Lead["source"]): { lead?: Lead; error?: string } {
  if (!body || typeof body !== "object") return { error: "Invalid request." };
  const b = body as Record<string, unknown>;
  if (b.company_website_hp) return { error: "spam" }; // honeypot
  const email = clip(b.email, 254);
  if (!email || !EMAIL_RE.test(email)) return { error: "Please enter a valid email address." };
  const services = Array.isArray(b.services) ? b.services.filter((s): s is string => typeof s === "string").slice(0, 10).map((s) => s.slice(0, 60)) : undefined;
  return {
    lead: {
      source,
      email,
      name: clip(b.name, 120),
      company: clip(b.company, 160),
      website: clip(b.website, 300),
      industry: clip(b.industry, 80),
      budget: clip(b.budget, 60),
      goals: clip(b.goals, 3000),
      services,
      meta: {
        ...(typeof b.meta === "object" && b.meta ? JSON.parse(JSON.stringify(b.meta).slice(0, 20000) || "{}") : {}),
        ...(clip(b.phone, 40) ? { phone: clip(b.phone, 40) } : {}),
        ...(clip(b.package, 80) ? { package: clip(b.package, 80) } : {}),
      },
    },
  };
}

export function leadChannels() {
  return {
    webhook: !!process.env.LEAD_WEBHOOK_URL,
    supabase: !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY),
    email: !!(process.env.RESEND_API_KEY && process.env.LEAD_NOTIFY_EMAIL),
  };
}

/**
 * Delivers a lead to every configured channel. Returns ok only if at least one
 * channel accepted it, so submissions are never silently discarded.
 */
export async function deliverLead(lead: Lead): Promise<{ ok: boolean; delivered: string[]; reason?: string }> {
  const record = { ...lead, created_at: new Date().toISOString() };
  const delivered: string[] = [];
  const ch = leadChannels();

  if (ch.webhook) {
    try {
      const r = await fetch(process.env.LEAD_WEBHOOK_URL!, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(record), signal: AbortSignal.timeout(8000) });
      if (r.ok) delivered.push("webhook");
    } catch {}
  }
  if (ch.supabase) {
    try {
      const r = await fetch(`${process.env.SUPABASE_URL}/rest/v1/leads`, {
        method: "POST",
        headers: { "content-type": "application/json", apikey: process.env.SUPABASE_SERVICE_ROLE_KEY!, authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`, prefer: "return=minimal" },
        body: JSON.stringify({ source: record.source, email: record.email, name: record.name, company: record.company, website: record.website, industry: record.industry, services: record.services, budget: record.budget, goals: record.goals, meta: record.meta }),
        signal: AbortSignal.timeout(8000),
      });
      if (r.ok) delivered.push("supabase");
    } catch {}
  }
  if (ch.email) {
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${process.env.RESEND_API_KEY}` },
        body: JSON.stringify({
          from: process.env.LEAD_FROM_EMAIL || "ThronZ Digital Website <onboarding@resend.dev>",
          to: [process.env.LEAD_NOTIFY_EMAIL],
          subject: `New ${record.source} lead: ${record.name || record.email}`,
          text: JSON.stringify(record, null, 2),
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (r.ok) delivered.push("email");
    } catch {}
  }

  // Local development fallback: keep leads in .data/leads.jsonl
  if (!delivered.length && process.env.NODE_ENV !== "production") {
    try {
      const dir = path.join(process.cwd(), ".data");
      await fs.mkdir(dir, { recursive: true });
      await fs.appendFile(path.join(dir, "leads.jsonl"), JSON.stringify(record) + "\n");
      delivered.push("local-file");
    } catch {}
  }

  if (!delivered.length) {
    const anyConfigured = ch.webhook || ch.supabase || ch.email;
    return { ok: false, delivered, reason: anyConfigured ? "delivery_failed" : "not_configured" };
  }
  return { ok: true, delivered };
}

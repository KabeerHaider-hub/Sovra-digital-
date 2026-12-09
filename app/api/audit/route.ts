import { NextResponse } from "next/server";
import { runAudit, type AuditReport } from "@/lib/audit/analyze";
import { AuditInputError, normalizeUrl } from "@/lib/audit/safeFetch";
import { clientIp, rateLimit } from "@/lib/server/rateLimit";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: Request) {
  if (!rateLimit(`audit:${clientIp(req)}`, 5, 10 * 60_000)) {
    return NextResponse.json({ error: "You’ve run several audits in a short time. Please try again in a few minutes." }, { status: 429 });
  }
  let target: URL;
  try {
    const body = await req.json();
    target = normalizeUrl(String(body?.url ?? ""));
  } catch (e) {
    return NextResponse.json({ error: e instanceof AuditInputError ? e.message : "Please enter a valid website address." }, { status: 400 });
  }
  try {
    const report = await runAudit(target);
    const aiSummary = await summarize(report);
    return NextResponse.json({ report, aiSummary });
  } catch (e) {
    const code = (e as { cause?: { code?: string } })?.cause?.code;
    const msg =
      e instanceof AuditInputError ? e.message
      : code === "EBLOCKED" ? "That address can’t be audited."
      : code === "ENOTFOUND" ? "We couldn’t find that website. Check the spelling."
      : e instanceof Error && /HTTP|web page/.test(e.message) ? e.message
      : "We couldn’t reach that website. It may be down, blocking automated checks, or too slow to respond.";
    return NextResponse.json({ error: msg }, { status: 422 });
  }
}

/** Optional AI-written summary, clearly separated from measured results. */
async function summarize(r: AuditReport): Promise<string | null> {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return null;
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5",
        max_tokens: 300,
        system: "You write a 3-sentence plain-English summary of a website audit for a small business owner. Use ONLY the evidence given. Do not invent numbers or claim anything that was not measured. No markdown.",
        messages: [{ role: "user", content: JSON.stringify({ overall: r.overall, categories: r.categories.map((c) => ({ name: c.name, score: c.score, checks: c.checks.map((k) => `${k.label}: ${k.status} (${k.detail})`) })) }) }],
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return null;
    const d = await res.json();
    return d.content?.[0]?.text?.trim() || null;
  } catch {
    return null;
  }
}

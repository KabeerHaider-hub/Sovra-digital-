import { NextResponse } from "next/server";
import { deliverLead, parseLead, type Lead } from "@/lib/server/leads";
import { clientIp, rateLimit } from "@/lib/server/rateLimit";

export async function POST(req: Request) {
  if (!rateLimit(`lead:${clientIp(req)}`, 6, 10 * 60_000)) {
    return NextResponse.json({ ok: false, error: "Too many submissions. Please try again in a few minutes." }, { status: 429 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  const raw = body as { source?: string };
  const source: Lead["source"] = raw?.source === "chat" || raw?.source === "audit" ? raw.source : "contact";
  const { lead, error } = parseLead(body, source);
  if (error === "spam") return NextResponse.json({ ok: true }); // quietly accept bots
  if (!lead) return NextResponse.json({ ok: false, error }, { status: 400 });

  const result = await deliverLead(lead);
  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        error:
          result.reason === "not_configured"
            ? "Our inbox isn’t connected yet, so this form couldn’t be delivered. Please email us directly instead."
            : "We couldn’t deliver your message right now. Please try again or email us directly.",
      },
      { status: 503 },
    );
  }
  return NextResponse.json({ ok: true, calLink: process.env.NEXT_PUBLIC_CAL_LINK || null });
}

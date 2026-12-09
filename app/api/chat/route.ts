import { NextResponse } from "next/server";
import { buildSystemPrompt } from "@/lib/ai/systemPrompt";
import { kbAnswer } from "@/lib/ai/knowledgeBase";
import { clientIp, rateLimit } from "@/lib/server/rateLimit";

type Msg = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  if (!rateLimit(`chat:${clientIp(req)}`, 30, 5 * 60_000)) {
    return NextResponse.json({ error: "You’re sending messages quickly. Please wait a moment." }, { status: 429 });
  }
  let messages: Msg[];
  try {
    const body = await req.json();
    messages = (Array.isArray(body.messages) ? body.messages : [])
      .filter((m: Msg) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-16)
      .map((m: Msg) => ({ role: m.role, content: m.content.slice(0, 1500) }));
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const last = [...messages].reverse().find((m) => m.role === "user");
  if (!last || !last.content.trim()) return NextResponse.json({ error: "Empty message." }, { status: 400 });
  // the conversation must start with a user turn for LLM APIs
  while (messages.length && messages[0].role !== "user") messages.shift();
  const turn = messages.filter((m) => m.role === "user").length;

  try {
    if (process.env.ANTHROPIC_API_KEY) {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
        body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5", max_tokens: 400, system: buildSystemPrompt(), messages }),
        signal: AbortSignal.timeout(20000),
      });
      if (r.ok) {
        const data = await r.json();
        const reply = (data.content || []).filter((c: { type: string }) => c.type === "text").map((c: { text: string }) => c.text).join("").trim();
        if (reply) return NextResponse.json({ reply, mode: "ai", action: wantsHuman(last.content) ? "lead_form" : undefined });
      }
    } else if (process.env.OPENAI_API_KEY) {
      const r = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
        body: JSON.stringify({ model: process.env.OPENAI_MODEL || "gpt-4o-mini", max_tokens: 400, messages: [{ role: "system", content: buildSystemPrompt() }, ...messages] }),
        signal: AbortSignal.timeout(20000),
      });
      if (r.ok) {
        const data = await r.json();
        const reply = data.choices?.[0]?.message?.content?.trim();
        if (reply) return NextResponse.json({ reply, mode: "ai", action: wantsHuman(last.content) ? "lead_form" : undefined });
      }
    }
  } catch {
    // fall through to the knowledge base
  }
  return NextResponse.json({ ...kbAnswer(last.content, turn), mode: "knowledge-base" });
}

const wantsHuman = (t: string) => /\b(human|person|someone|book|call me|contact|email me)\b/i.test(t);

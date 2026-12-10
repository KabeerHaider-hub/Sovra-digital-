/**
 * Offline knowledge-base responder. Used when no LLM API key is configured.
 * Deterministic, honest and limited: it only answers from lib/content.ts.
 */
import { faqs, oneTime, retainers, services } from "@/lib/content";

export type KBReply = { reply: string; suggestions?: string[]; action?: "lead_form" | "audit" };

const has = (t: string, words: string[]) => words.some((w) => t.includes(w));

export function kbAnswer(raw: string, turn: number): KBReply {
  const t = raw.toLowerCase();

  if (has(t, ["human", "person", "talk to someone", "agent", "call me", "contact", "book", "meeting", "appointment with you", "discovery"]))
    return { reply: "Happy to connect you with the team. Leave your name and email below and we’ll reply within one business day, or use the Book a call form.", action: "lead_form" };

  if (has(t, ["audit", "score", "analy", "check my site", "review my website"]))
    return { reply: "Our free ThronZ AI Audit checks your site across 10 categories, from speed and SEO to chat, booking and AI-search readiness, and gives you 3 fixes to start with.", action: "audit", suggestions: ["What does it cost to fix?", "Talk to a human"] };

  if (has(t, ["receptionist", "voice", "phone", "missed call", "24/7", "whatsapp", "instagram dm"]))
    return { reply: "Royal Receptionist answers chats, DMs and (optionally) calls 24/7, qualifies enquiries and books appointments. Setup is $300–$600, then $150–$400/month depending on usage and integrations.", suggestions: ["Book a demo", "Which industries?"] };

  if (has(t, ["dental", "clinic", "doctor", "patient", "health", "medical"]))
    return { reply: "For clinics we usually combine an AI receptionist for enquiries and booking with local SEO and a conversion-focused website. Are most of your enquiries coming through your website, phone calls or social media?", suggestions: ["Phone calls", "Instagram", "Website"] };

  if (has(t, ["real estate", "property", "realtor", "broker", "agent listing"]))
    return { reply: "For real estate we set up instant enquiry replies, qualification by budget, area and timeline, viewing scheduling and automated follow-ups. Where do most of your leads come from today?", suggestions: ["Property portals", "Instagram / Meta ads", "Website"] };

  if (has(t, ["shopify", "ecommerce", "e-commerce", "store", "dtc", "cart"]))
    return { reply: "For Shopify brands: store builds or redesigns ($1,500–$4,000), product page and checkout optimisation, AI support and abandoned cart flows. What’s the biggest bottleneck right now: traffic, conversion or support?", suggestions: ["Conversion", "Traffic", "Support load"] };

  if (has(t, ["phone call", "instagram", "website", "portal", "traffic", "conversion", "support"]) && turn > 1)
    return { reply: "Got it. That’s exactly where an AI assistant plus a tighter funnel helps. Want me to pass this to the team so they can suggest a setup and send a quote?", action: "lead_form" };

  if (has(t, ["price", "cost", "how much", "pricing", "budget", "package", "quote"])) {
    return {
      reply: `Starting points: ${oneTime.slice(0, 3).map((o) => `${o.name} ${o.price}`).join(", ")}; retainers like ${retainers.slice(2, 4).map((r) => `${r.name} ${r.price}/mo`).join(" and ")}. The flagship Growth OS is $2,000–$4,500/mo. Ad spend is separate.`,
      suggestions: ["Starter vs Growth vs Royal?", "Get a custom quote"],
    };
  }
  if (has(t, ["starter", "growth", "royal", "tier"]))
    return { reply: "Starter (from $500 one-time) gets you a site or landing page with an AI chatbot. Growth (from $600/mo) adds a retainer plus trained chatbot and follow-ups. Royal ($2,000–$4,500/mo) is the full Growth OS system.", suggestions: ["Get a custom quote"] };

  if (has(t, ["seo", "geo", "chatgpt", "perplexity", "ai search", "rank"]))
    return { reply: "SEO + AI Search ($600–$1,500/mo) covers technical fixes, content, local SEO and tracking whether ChatGPT, Gemini and Perplexity mention you. Nobody can guarantee rankings, and we won’t pretend to." };

  for (const s of services) {
    if (t.includes(s.title.toLowerCase().split(" ")[0]) || s.items.some((i) => t.includes(i.toLowerCase())))
      return { reply: `${s.title}: ${s.short} ${s.from}.`, suggestions: ["Pricing", "Talk to a human"] };
  }

  const faq = faqs.find((f) => f.q.toLowerCase().split(/\W+/).filter((w) => w.length > 4).some((w) => t.includes(w)));
  if (faq) return { reply: faq.a };

  if (turn <= 1 || has(t, ["hi", "hello", "hey", "salam"]))
    return { reply: "Hi! I’m the ThronZ AI Assistant. What kind of business do you run, and what would you most like to improve: more leads, faster replies, or a better website?", suggestions: ["I run a clinic", "Real estate", "Shopify store", "Pricing"] };

  return { reply: "I’m not sure about that one, and I’d rather not guess. Want me to pass your question to the team? They reply within one business day.", action: "lead_form" };
}

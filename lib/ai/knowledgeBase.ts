/**
 * Offline knowledge-base responder. Used when no LLM API key is configured.
 * Deterministic, honest and limited: it only answers from lib/content.ts and lib/services.ts.
 */
import { faqs } from "@/lib/content";
import { services, usd, priceLabel, type ServiceDef } from "@/lib/services";

export type KBReply = { reply: string; suggestions?: string[]; action?: "lead_form" | "audit" };

const has = (t: string, words: string[]) => words.some((w) => t.includes(w));

/** Words that point to each service, checked in order. */
const serviceWords: Record<string, string[]> = {
  "mobile-app-development": ["mobile app", "an app", "app development", "apps", "ios", "android", "flutter", "react native"],
  "marketplace-management": ["amazon", "walmart", "ebay", "tiktok shop", "marketplace", "seller central"],
  "ecommerce-development": ["shopify", "woocommerce", "online store", "ecommerce", "e-commerce", "store"],
  "ai-automation": ["chatbot", "ai agent", "automation", "automate", "bot", "n8n", "zapier", "workflow"],
  "software-solutions": ["crm", "pos", "inventory", "software", "erp", "dashboard", "portal system"],
  "seo-services": ["seo", "rank", "google search", "organic", "backlink"],
  "ppc-paid-advertising": ["ppc", "google ads", "meta ads", "facebook ads", "paid ads", "advertis", "ads"],
  "social-media-marketing": ["social media", "instagram", "facebook page", "tiktok", "linkedin", "posts", "content"],
  "branding-creative": ["logo", "brand", "identity", "packaging", "design kit"],
  "ebook-writing-publishing": ["ebook", "e-book", "book", "kindle", "kdp", "ghostwrit", "publish"],
  "website-development": ["website", "web site", "landing page", "wordpress", "web design", "site"],
};

function describe(s: ServiceDef): string {
  const pk = s.packages.map((p) => `${p.name} ${usd(p.price)}${p.billing === "monthly" ? "/mo" : ""}`).join(", ");
  return `${s.title}: ${s.short} Packages: ${pk}. Full details at /services/${s.slug}.${s.note ? ` ${s.note}` : ""}`;
}

export function kbAnswer(raw: string, turn: number): KBReply {
  const t = raw.toLowerCase();

  if (has(t, ["human", "person", "talk to someone", "call me", "contact", "book a call", "meeting", "quote", "get started"]))
    return { reply: "Happy to connect you with the team. Leave your name and email below and we’ll reply within one business day, or use the form on the Contact page.", action: "lead_form" };

  if (has(t, ["audit", "score", "analy", "check my site", "review my website"]))
    return { reply: "Our free ThronZ AI Audit checks your site across 10 categories, from speed and SEO to chat and booking, and gives you 3 fixes to start with.", action: "audit", suggestions: ["Website packages", "Talk to a human"] };

  const slug = Object.keys(serviceWords).find((k) => serviceWords[k].some((w) => t.includes(w)));
  const svc = slug ? services.find((s) => s.slug === slug) : undefined;
  if (svc) return { reply: describe(svc), suggestions: ["Get a quote", "Other services"] };

  if (has(t, ["price", "cost", "how much", "pricing", "budget", "package", "cheap"]))
    return {
      reply: `Starting prices: ${services.map((s) => `${s.title} ${priceLabel(s).replace("From ", "")}`).join("; ")}. Ad spend is separate. Which service are you interested in?`,
      suggestions: ["Website", "Shopify store", "SEO", "Social media"],
    };

  if (has(t, ["service", "what do you do", "offer", "help with"]))
    return { reply: `We offer ${services.length} services: ${services.map((s) => s.title).join(", ")}. What would you like to build or improve?`, suggestions: ["Website", "Mobile app", "Amazon", "Branding"] };

  if (has(t, ["portfolio", "case stud", "clients", "examples", "previous work"]))
    return { reply: "Our portfolio is coming soon. We only publish real projects with the client’s approval. Happy to talk through how we’d approach yours.", action: "lead_form" };

  const faq = faqs.find((f) => f.q.toLowerCase().split(/\W+/).filter((w) => w.length > 4).some((w) => t.includes(w)));
  if (faq) return { reply: faq.a };

  if (turn <= 1 || has(t, ["hi", "hello", "hey", "salam"]))
    return { reply: "Hi! I’m the ThronZ AI Assistant. What would you like help with: a website or app, an online store or marketplace, marketing, or branding?", suggestions: ["Website", "Shopify store", "Amazon", "Pricing"] };

  return { reply: "I’m not sure about that one, and I’d rather not guess. Want me to pass your question to the team? They reply within one business day.", action: "lead_form" };
}

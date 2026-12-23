import { safeFetch, type FetchResult } from "./safeFetch";

export type CheckStatus = "pass" | "fail" | "warn" | "na";
export type Check = { id: string; label: string; status: CheckStatus; detail: string; weight: number; fix?: string };
export type Category = { id: string; name: string; score: number | null; note?: string; checks: Check[] };
export type Recommendation = { title: string; why: string; category: string; service: string };
export type AuditReport = {
  url: string;
  finalUrl: string;
  fetchedAt: string;
  overall: number;
  categories: Category[];
  strengths: string[];
  issues: string[];
  recommendations: Recommendation[];
  opportunities: string[];
  pagespeed: { measured: boolean; score?: number; lcp?: string; cls?: string; tbt?: string; note?: string };
};

const rx = (html: string, re: RegExp) => html.match(re);
const count = (html: string, re: RegExp) => (html.match(re) || []).length;
const textOf = (s?: string | null) => (s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

function metaContent(html: string, key: string): string | null {
  const re = new RegExp(`<meta[^>]+(?:name|property)=["']${key}["'][^>]*>`, "i");
  const tag = html.match(re)?.[0];
  if (!tag) return null;
  return tag.match(/content=["']([^"']*)["']/i)?.[1] ?? "";
}

async function tryFetch(u: URL, accept = "text/plain,*/*"): Promise<FetchResult | null> {
  try {
    return await safeFetch(u, { maxBytes: 300_000, timeoutMs: 6000, accept });
  } catch {
    return null;
  }
}

async function pagespeed(url: string): Promise<AuditReport["pagespeed"]> {
  const key = process.env.PAGESPEED_API_KEY;
  if (!key) return { measured: false, note: "Lab speed test not run (PageSpeed API not configured). Scores use server response time and page weight only." };
  try {
    const api = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&strategy=mobile&category=performance&key=${key}`;
    const r = await fetch(api, { signal: AbortSignal.timeout(45000) });
    if (!r.ok) return { measured: false, note: "PageSpeed test did not complete for this URL." };
    const d = await r.json();
    const lh = d.lighthouseResult;
    return {
      measured: true,
      score: Math.round((lh?.categories?.performance?.score ?? 0) * 100),
      lcp: lh?.audits?.["largest-contentful-paint"]?.displayValue,
      cls: lh?.audits?.["cumulative-layout-shift"]?.displayValue,
      tbt: lh?.audits?.["total-blocking-time"]?.displayValue,
    };
  } catch {
    return { measured: false, note: "PageSpeed test timed out." };
  }
}

const C = (id: string, label: string, ok: boolean | null, weight: number, detail: string, fix?: string, warn = false): Check => ({
  id, label, weight, detail, fix,
  status: ok === null ? "na" : ok ? "pass" : warn ? "warn" : "fail",
});

export async function runAudit(target: URL): Promise<AuditReport> {
  const page = await safeFetch(target);
  if (page.status >= 400) throw new Error(`The site responded with HTTP ${page.status}.`);
  const ctype = page.headers["content-type"] || "";
  if (!/html/i.test(ctype)) throw new Error("That address didn’t return a web page.");

  const html = page.body;
  const lower = html.toLowerCase();
  const final = new URL(page.url);
  const origin = final.origin;

  const [robots, sitemap, llms, psi] = await Promise.all([
    tryFetch(new URL("/robots.txt", origin)),
    tryFetch(new URL("/sitemap.xml", origin), "application/xml,text/xml,*/*"),
    tryFetch(new URL("/llms.txt", origin)),
    pagespeed(final.toString()),
  ]);
  const robotsTxt = robots && robots.status === 200 && !/<html/i.test(robots.body) ? robots.body : null;
  const hasSitemap = !!(sitemap && sitemap.status === 200 && /<(urlset|sitemapindex)/i.test(sitemap.body)) || /sitemap:/i.test(robotsTxt || "");

  // ---- parse
  const title = textOf(rx(html, /<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]);
  const desc = metaContent(html, "description");
  const h1s = count(html, /<h1[\s>]/gi);
  const h2s = count(html, /<h2[\s>]/gi);
  const imgs = html.match(/<img\b[^>]*>/gi) || [];
  const imgsWithAlt = imgs.filter((t) => /\balt=["'][^"']+["']/i.test(t)).length;
  const viewport = metaContent(html, "viewport");
  const canonical = /<link[^>]+rel=["']canonical["']/i.test(html);
  const robotsMeta = metaContent(html, "robots") || "";
  const lang = /<html[^>]+lang=["'][a-z]/i.test(html);
  const og = !!metaContent(html, "og:title") && !!metaContent(html, "og:image");
  const scripts = count(html, /<script\b/gi);
  const jsonLd = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const schemaTypes = new Set<string>();
  for (const block of jsonLd) for (const m of block.matchAll(/"@type"\s*:\s*"([^"]+)"/g)) schemaTypes.add(m[1]);
  const hasType = (...t: string[]) => t.some((x) => [...schemaTypes].some((s) => s.toLowerCase().includes(x.toLowerCase())));
  const forms = count(html, /<form\b/gi);
  const tel = /href=["']tel:/i.test(html);
  const mailto = /href=["']mailto:/i.test(html);
  const whatsapp = /wa\.me\/|api\.whatsapp\.com|whatsapp:\/\//i.test(html);
  const contactLink = /href=["'][^"']*contact[^"']*["']/i.test(html);
  const ctaText = /(book|schedule|get (a )?quote|get started|contact us|call (us|now)|request|enquire|inquire|buy now|shop now|add to cart|free consultation)/i.test(textOf(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, "")));

  const chat = detect(lower, { Intercom: "intercom", Tawk: "tawk.to", Crisp: "crisp.chat", Drift: "drift.com", "HubSpot chat": "js.hs-scripts", Tidio: "tidio", "Zendesk chat": "zdassets", LiveChat: "livechatinc", Freshchat: "freshchat", Botpress: "botpress", Voiceflow: "voiceflow", ManyChat: "manychat", Chatbase: "chatbase", "Shopify Inbox": "shopify-chat" });
  const booking = detect(lower, { Calendly: "calendly.com", "Cal.com": "cal.com/", Acuity: "acuityscheduling", Setmore: "setmore", SimplyBook: "simplybook", Zocdoc: "zocdoc", Booksy: "booksy", "Square Appointments": "squareup.com/appointments", Fresha: "fresha.com", Vagaro: "vagaro", "Google booking": "reserve with google" });
  const reviews = detect(lower, { Trustpilot: "trustpilot", "Elfsight reviews": "elfsight", Yotpo: "yotpo", "Judge.me": "judge.me", Birdeye: "birdeye", Podium: "podium", "Google reviews widget": "google-reviews", Reviews_io: "reviews.io", Okendo: "okendo", Stamped: "stamped.io" });
  const tracking = detect(lower, { "Google Analytics 4": "gtag(", "Google Tag Manager": "googletagmanager.com/gtm", "Meta Pixel": "fbq(", "TikTok Pixel": "analytics.tiktok.com", "LinkedIn Insight": "snap.licdn.com", "Microsoft Clarity": "clarity.ms", Hotjar: "hotjar", "Google Ads": "googleadservices" });
  const aiBots = ["gptbot", "claudebot", "perplexitybot", "google-extended", "ccbot", "oai-searchbot"];
  const blocksAi = robotsTxt ? aiBots.filter((b) => new RegExp(`user-agent:\\s*${b}[\\s\\S]*?disallow:\\s*/\\s*(\\n|$)`, "i").test(robotsTxt)) : [];

  const https = final.protocol === "https:";
  const compressed = /(br|gzip|zstd|deflate)/i.test(page.headers["content-encoding"] || "");
  const kb = Math.round(page.bytes / 1024);

  // ---- categories
  const perfChecks: Check[] = [
    C("ttfb", "Server response time", page.ms < 1800, 3, `${page.ms} ms to load the HTML (measured from our server)`, "Speed up hosting or add a CDN and caching so the page starts loading faster.", page.ms < 3000),
    C("weight", "HTML page weight", kb < 250, 2, `${kb} KB of HTML`, "Trim inline code and heavy builder markup from the page.", kb < 600),
    C("compress", "Text compression", compressed, 2, compressed ? `Served with ${page.headers["content-encoding"]}` : "No compression header found", "Enable Brotli or Gzip compression on your server or CDN."),
    C("scripts", "Script count", scripts <= 30, 1, `${scripts} script tags`, "Remove unused apps, plugins and third-party scripts.", scripts <= 60),
  ];
  if (psi.measured) perfChecks.unshift(C("psi", "Mobile PageSpeed (lab)", (psi.score ?? 0) >= 70, 6, `Score ${psi.score}/100 · LCP ${psi.lcp} · CLS ${psi.cls}`, "Optimise images, defer scripts and reduce render-blocking resources.", (psi.score ?? 0) >= 50));

  const categories: Category[] = [
    { id: "performance", name: "Website performance", score: null, note: psi.measured ? "Includes a Google PageSpeed mobile lab test." : psi.note, checks: perfChecks },
    {
      id: "tech", name: "Technical SEO", score: null, checks: [
        C("https", "Secure HTTPS", https, 3, https ? "Served over HTTPS" : "Not served over HTTPS", "Install an SSL certificate and redirect all traffic to HTTPS."),
        C("robots", "robots.txt", !!robotsTxt, 1, robotsTxt ? "Found" : "Not found", "Add a robots.txt that points search engines to your sitemap."),
        C("sitemap", "XML sitemap", hasSitemap, 2, hasSitemap ? "Found" : "Not found at /sitemap.xml or in robots.txt", "Publish an XML sitemap and submit it in Google Search Console."),
        C("canonical", "Canonical tag", canonical, 1, canonical ? "Present" : "Missing", "Add a canonical tag to avoid duplicate-content confusion."),
        C("index", "Indexable", !/noindex/i.test(robotsMeta), 3, /noindex/i.test(robotsMeta) ? "Page is set to noindex" : "No noindex directive", "Remove the noindex directive so search engines can list the page."),
        C("lang", "Language declared", lang, 1, lang ? "html lang set" : "Missing html lang", "Declare the page language in the <html> tag."),
      ],
    },
    {
      id: "onpage", name: "On-page SEO", score: null, checks: [
        C("title", "Title tag", title.length >= 15 && title.length <= 65, 3, title ? `“${title.slice(0, 80)}” (${title.length} chars)` : "Missing", "Write a 50–60 character title with your main service and location.", !!title),
        C("desc", "Meta description", !!desc && desc.length >= 50 && desc.length <= 170, 2, desc ? `${desc.length} characters` : "Missing", "Write a compelling 140–160 character meta description with a clear benefit.", !!desc),
        C("h1", "Single H1 heading", h1s === 1, 2, `${h1s} H1 heading(s)`, "Use exactly one H1 that says what you do and for whom.", h1s > 1),
        C("h2", "Section headings", h2s >= 2, 1, `${h2s} H2 headings`, "Structure the page with descriptive H2 section headings."),
        C("alt", "Image alt text", imgs.length === 0 ? null : imgsWithAlt / imgs.length >= 0.8, 1, imgs.length ? `${imgsWithAlt}/${imgs.length} images have alt text` : "No images found", "Add descriptive alt text to images.", true),
        C("og", "Social sharing tags", og, 1, og ? "Open Graph title and image found" : "Open Graph tags incomplete", "Add Open Graph title, description and image for better link previews."),
      ],
    },
    {
      id: "mobile", name: "Mobile friendliness", score: null, note: "Based on the mobile viewport setup; full rendering is checked by the PageSpeed test when enabled.", checks: [
        C("viewport", "Responsive viewport", !!viewport && /width=device-width/i.test(viewport), 4, viewport ? `viewport: ${viewport}` : "No viewport meta tag", "Add <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">."),
        C("zoom", "Zoom allowed", !viewport || !/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/i.test(viewport), 1, "Pinch-zoom setting checked", "Allow users to zoom; it’s an accessibility requirement.", true),
      ],
    },
    {
      id: "conversion", name: "Conversion experience", score: null, checks: [
        C("cta", "Clear call to action", ctaText, 3, ctaText ? "Action wording found (book, quote, contact…)" : "No clear action wording found", "Add one primary call to action above the fold, such as “Book a consultation”."),
        C("form", "Lead capture form", forms > 0, 2, `${forms} form(s) on the page`, "Add a short enquiry form (3–4 fields) on the homepage."),
      ],
    },
    {
      id: "contact", name: "Contact accessibility", score: null, checks: [
        C("tel", "Tap-to-call phone link", tel, 2, tel ? "tel: link found" : "No tap-to-call link", "Add a tap-to-call phone link in the header for mobile visitors."),
        C("email", "Email or contact page", mailto || contactLink, 2, mailto ? "mailto: link found" : contactLink ? "Contact page link found" : "Not found", "Link to a contact page or email from every page."),
        C("wa", "WhatsApp", whatsapp, 1, whatsapp ? "WhatsApp link found" : "No WhatsApp link", "Add a WhatsApp chat link, especially for UAE and UK audiences.", true),
        C("local", "Business details markup", hasType("LocalBusiness", "Organization", "MedicalClinic", "Dentist", "RealEstateAgent", "Store"), 1, schemaTypes.size ? `Schema: ${[...schemaTypes].slice(0, 6).join(", ")}` : "No structured data", "Add Organization or LocalBusiness schema with your address and hours."),
      ],
    },
    {
      id: "chat", name: "Chat & booking availability", score: null, checks: [
        C("chat", "Live chat or chatbot", chat.length > 0, 3, chat.length ? chat.join(", ") : "No chat widget detected", "Add an AI chat assistant that answers questions and captures leads 24/7."),
        C("booking", "Online booking", booking.length > 0, 3, booking.length ? booking.join(", ") : "No booking tool detected", "Let visitors book appointments online instead of waiting for a call back."),
      ],
    },
    {
      id: "reviews", name: "Reviews & reputation signals", score: null, note: "On-page signals only. Your Google or platform rating is not measured.", checks: [
        C("rschema", "Review / rating markup", hasType("Review", "AggregateRating"), 2, hasType("Review", "AggregateRating") ? "Found" : "Not found", "Mark up genuine reviews with AggregateRating schema."),
        C("rwidget", "Reviews shown on site", reviews.length > 0 || /testimonial|reviews?\b/i.test(lower.slice(0, 400000)), 2, reviews.length ? reviews.join(", ") : /testimonial|reviews?\b/i.test(lower) ? "Review or testimonial wording found" : "No reviews shown", "Show real customer reviews near your calls to action."),
      ],
    },
    {
      id: "tracking", name: "Advertising & tracking readiness", score: null, checks: [
        C("analytics", "Analytics installed", tracking.some((t) => /Analytics|Tag Manager|Clarity|Hotjar/.test(t)), 3, tracking.length ? tracking.join(", ") : "No analytics detected", "Install Google Analytics 4 (via Tag Manager) to measure visitors and leads."),
        C("pixels", "Ad pixels", tracking.some((t) => /Pixel|Insight|Google Ads/.test(t)), 2, tracking.filter((t) => /Pixel|Insight|Google Ads/.test(t)).join(", ") || "No ad pixels detected", "Install the Meta Pixel and Google Ads tag so ads can be optimised and retargeted."),
      ],
    },
    {
      id: "ai", name: "AI search visibility", score: null, note: "Readiness signals for ChatGPT, Gemini, Perplexity and Google AI results. Actual AI mentions are not measured here.", checks: [
        C("sd", "Structured data", schemaTypes.size > 0, 3, schemaTypes.size ? `${schemaTypes.size} schema type(s)` : "None", "Add structured data so AI systems understand who you are and what you offer."),
        C("faq", "FAQ content markup", hasType("FAQPage"), 1, hasType("FAQPage") ? "FAQPage schema found" : "No FAQ schema", "Publish clear Q&A content with FAQPage schema; AI answers love it.", true),
        C("aibots", "AI crawlers allowed", robotsTxt ? blocksAi.length === 0 : null, 2, blocksAi.length ? `robots.txt blocks: ${blocksAi.join(", ")}` : robotsTxt ? "No AI crawlers blocked" : "No robots.txt to check", "Allow AI crawlers you want to be found by in robots.txt."),
        C("llms", "llms.txt guide", !!(llms && llms.status === 200 && !/<html/i.test(llms.body)), 1, llms && llms.status === 200 ? "Found" : "Not found", "Publish an llms.txt summarising your business for AI assistants.", true),
        C("answer", "Clear description", !!desc && !!title, 1, "Title and description present", "Write a clear one-sentence description of your business and location."),
      ],
    },
  ];

  for (const c of categories) {
    const m = c.checks.filter((k) => k.status !== "na");
    const tot = m.reduce((s, k) => s + k.weight, 0);
    const got = m.reduce((s, k) => s + (k.status === "pass" ? k.weight : k.status === "warn" ? k.weight * 0.5 : 0), 0);
    c.score = tot ? Math.round((got / tot) * 100) : null;
  }
  const scored = categories.filter((c) => c.score !== null);
  const overall = Math.round(scored.reduce((s, c) => s + (c.score || 0), 0) / Math.max(1, scored.length));

  const all = categories.flatMap((c) => c.checks.map((k) => ({ ...k, cat: c.name })));
  const failing = all.filter((k) => k.status === "fail" || k.status === "warn").sort((a, b) => b.weight - a.weight + (a.status === "warn" ? 0.5 : 0) - (b.status === "warn" ? 0.5 : 0));
  const recs: Recommendation[] = [];
  const usedCats = new Set<string>();
  for (const k of failing) {
    if (recs.length >= 3) break;
    if (usedCats.has(k.cat) || !k.fix) continue;
    usedCats.add(k.cat);
    recs.push({ title: k.fix, why: `${k.label}: ${k.detail}`, category: k.cat, service: serviceFor(k.cat) });
  }

  const opportunities = categories
    .filter((c) => c.score !== null && c.score < 60)
    .map((c) => `${c.name} (${c.score}/100) → ${serviceFor(c.name)}`);

  return {
    url: target.toString(),
    finalUrl: final.toString(),
    fetchedAt: new Date().toISOString(),
    overall,
    categories,
    strengths: all.filter((k) => k.status === "pass" && k.weight >= 2).slice(0, 6).map((k) => `${k.label}: ${k.detail}`),
    issues: failing.slice(0, 8).map((k) => `${k.label}: ${k.detail}`),
    recommendations: recs,
    opportunities,
    pagespeed: psi,
  };
}

function detect(lower: string, map: Record<string, string>) {
  return Object.entries(map).filter(([, needle]) => lower.includes(needle)).map(([name]) => name.replace("_", "."));
}

function serviceFor(cat: string) {
  if (/performance|technical|on-page|mobile/i.test(cat)) return "Website Design & Development + SEO Services";
  if (/conversion|contact/i.test(cat)) return "Website Design & Development";
  if (/chat|booking/i.test(cat)) return "AI & Automation (chatbot and booking)";
  if (/review/i.test(cat)) return "AI & Automation (review requests)";
  if (/tracking|advertising/i.test(cat)) return "PPC & Paid Advertising";
  if (/ai search/i.test(cat)) return "SEO Services (AI search visibility)";
  return "Custom package";
}

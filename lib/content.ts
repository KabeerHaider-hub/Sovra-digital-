/**
 * Single source of truth for SOVRA DIGITAL business content.
 * Pricing and positioning come from the "AI-First Digital Agency, 2027 Business Roadmap".
 * The chatbot knowledge base reads from this same file, so prices never drift.
 */

export const brand = {
  name: "SOVRA DIGITAL",
  positioning: "Your AI Growth Partner",
  tagline: "Rule Your Market. Powered by AI.",
  statement: "We build. AI does the boring part. You grow.",
  // Placeholders until the real details are supplied
  email: "hello@sovradigital.example",
  phone: "+00 000 000 0000",
  location: "Built in Pakistan for the US, UK, UAE and beyond",
  socials: [
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "TikTok", href: "#" },
    { label: "X", href: "#" },
    { label: "YouTube", href: "#" },
  ],
};

export type Service = {
  id: string;
  title: string;
  short: string;
  items: string[];
  from: string;
  note?: string;
};

export const services: Service[] = [
  {
    id: "web",
    title: "Website Development",
    short: "Fast, conversion-built websites and stores where design, technology and revenue work as one system.",
    items: ["Business websites", "Landing pages", "E-commerce & Shopify", "WordPress development", "Redesigns", "Conversion optimisation", "Maintenance"],
    from: "Landing page sprint from $500",
    note: "Every website includes a 3-month AI Care Plan.",
  },
  {
    id: "brand",
    title: "Branding & Creative",
    short: "Identities with presence. Strategy, logo, visual systems and the templates that keep you consistent.",
    items: ["Brand strategy", "Logo design", "Visual identity", "Brand guidelines", "Social templates", "Creative direction", "Collateral", "Personal branding"],
    from: "Brand identity kit from $400",
  },
  {
    id: "social",
    title: "Social Media & Content",
    short: "Strategy, short-form video and a content engine that keeps showing up while you run the business.",
    items: ["Social strategy", "Content calendars", "Management", "Short-form video", "Reels & TikTok", "Community management", "AI-assisted repurposing"],
    from: "Social Growth from $600/mo",
  },
  {
    id: "ppc",
    title: "PPC Advertising",
    short: "Google, Meta and TikTok campaigns with clean tracking, steady creative testing and reporting you can read.",
    items: ["Google Ads", "Meta Ads", "TikTok Ads", "Campaign strategy", "Conversion tracking", "Creative testing", "Landing page optimisation", "Reporting"],
    from: "PPC Management from $500/mo or 10–15% of spend",
    note: "Ad spend is paid to the platforms and is separate from our fee.",
  },
  {
    id: "seo",
    title: "SEO & AI Search",
    short: "Rank in Google and become the answer ChatGPT, Claude, Perplexity and Gemini cite. Generative Engine Optimisation included.",
    items: ["Technical SEO", "On-page SEO", "Local SEO", "Content strategy", "Keyword research", "Authority building", "GEO", "AI visibility tracking"],
    from: "SEO + AI Search from $600/mo",
  },
  {
    id: "ai",
    title: "AI Automation & Chatbots",
    short: "Chatbots, voice receptionists and workflows that answer every lead fast, book appointments and remove busywork.",
    items: ["Website chatbots", "AI receptionists", "Voice agents", "Lead qualification", "Appointment booking", "CRM automation", "Follow-ups", "Reporting automation", "WhatsApp & DM bots"],
    from: "AI chatbot setup from $600",
  },
];

export const oneTime = [
  { name: "Landing Page Sprint", desc: "1 high-converting page, copy, tracking, chatbot install, 7-day delivery", price: "$500 – $900" },
  { name: "Business Website", desc: "5–8 pages, on-page SEO, booking and chat", price: "$1,200 – $3,000" },
  { name: "Shopify Store Build", desc: "Theme customisation, product pages, speed, apps, tracking", price: "$1,500 – $4,000" },
  { name: "Brand Identity Kit", desc: "Logo, colours, type, social templates, brand guide", price: "$400 – $1,200" },
  { name: "AI Chatbot Setup", desc: "Trained on your site and FAQs, lead capture, booking, CRM sync", price: "$600 – $2,000" },
  { name: "AI Voice Receptionist", desc: "Answers calls 24/7, books appointments, SMS follow-up", price: "$1,000 – $3,000" },
  { name: "Automation Build", desc: "Lead-to-CRM, follow-ups, reviews, reporting", price: "$500 – $2,500" },
];

export const retainers = [
  { name: "Social Growth", desc: "12–16 posts, 8 short-form videos, captions, scheduling, community replies", price: "$600 – $1,500" },
  { name: "PPC Management", desc: "Google & Meta campaigns, creative testing, tracking, weekly report. Ad spend separate.", price: "$500 – $1,500 or 10–15% of spend" },
  { name: "SEO + AI Search (GEO)", desc: "Technical fixes, 4 articles, local SEO, AI-search visibility tracking", price: "$600 – $1,500" },
  { name: "AI Care Plan", desc: "Chatbot or voice agent hosting, updates, monthly optimisation, usage report", price: "$150 – $500" },
  { name: "Growth OS (flagship)", desc: "Social + PPC + SEO + AI chatbot + automations + live dashboard", price: "$2,000 – $4,500" },
];

export const tiers = [
  {
    name: "Starter",
    for: "Businesses starting their digital growth journey",
    price: "from $500",
    cadence: "one-time",
    features: [
      "Landing page sprint or business website",
      "On-page SEO and conversion tracking",
      "AI chatbot install with lead capture",
      "3-month AI Care Plan included",
      "Booking and contact flows",
    ],
    cta: "Start with Starter",
  },
  {
    name: "Growth",
    for: "Teams ready to turn traffic into a steady flow of leads",
    price: "from $600",
    cadence: "per month",
    highlight: true,
    features: [
      "Everything in Starter",
      "One growth retainer: SEO + AI Search, Social Growth or PPC",
      "AI chatbot trained on your business",
      "Automated lead follow-ups to your CRM",
      "Monthly report and strategy call",
    ],
    cta: "Choose Growth",
  },
  {
    name: "Royal",
    for: "Businesses that want one fully integrated growth system",
    price: "$2,000 – $4,500",
    cadence: "per month",
    features: [
      "Growth OS: Social + PPC + SEO + AI chatbot",
      "Workflow automations across your funnel",
      "Live client dashboard (rolling out 2027)",
      "AI receptionist options: chat, DM and voice",
      "Priority team and weekly reporting",
    ],
    cta: "Go Royal",
  },
];

export const tierCompare: { feature: string; values: [string, string, string] }[] = [
  { feature: "Website or landing page", values: ["✓", "✓", "✓"] },
  { feature: "AI chatbot with lead capture", values: ["Install", "Trained", "Trained + DM/voice options"] },
  { feature: "SEO + AI Search (GEO)", values: ["On-page", "Optional retainer", "✓"] },
  { feature: "Social Growth", values: ["—", "Optional retainer", "✓"] },
  { feature: "PPC management", values: ["—", "Optional retainer", "✓"] },
  { feature: "Automations", values: ["—", "Follow-ups", "Full funnel"] },
  { feature: "Reporting", values: ["—", "Monthly", "Weekly + dashboard"] },
];

export const industries = [
  {
    id: "clinics",
    name: "Clinics & Healthcare",
    headline: "Every patient enquiry answered, even at 2 a.m.",
    problem: "Calls go unanswered after hours, DMs sit for days and new patients book with whoever replies first.",
    solution: ["AI receptionist for enquiries", "Online appointment booking", "Local SEO for “near me” searches", "Automated reminders and follow-ups", "Conversion-built service pages"],
  },
  {
    id: "realestate",
    name: "Real Estate",
    headline: "Qualify buyers before your agents pick up the phone.",
    problem: "Portal leads arrive in bursts, half are tyre-kickers and the serious ones go cold while agents chase the rest.",
    solution: ["Instant property enquiry replies", "Budget, area and timeline qualification", "Viewing scheduling", "Automated nurture sequences", "Listing landing pages and lead routing"],
  },
  {
    id: "local",
    name: "Local Services",
    headline: "Stop losing jobs to missed calls.",
    problem: "Busy crews can’t answer the phone, reviews are thin and the website doesn’t book anything.",
    solution: ["Missed-call text-back and lead capture", "Review request automation", "Local SEO and Google Business Profile", "Automated booking", "Targeted local ads"],
  },
  {
    id: "ecommerce",
    name: "Shopify & E-commerce",
    headline: "A faster store, smarter support, fewer abandoned carts.",
    problem: "Slow product pages, support tickets piling up and carts that never come back.",
    solution: ["Shopify builds and redesigns", "Product page and checkout optimisation", "AI support for order and product questions", "Abandoned cart workflows", "Meta and Google ads, plus SEO"],
  },
];

export const processSteps = [
  { n: "01", title: "Discover", text: "A free AI audit and a 20-minute call to understand your goals, numbers and bottlenecks." },
  { n: "02", title: "Strategize", text: "A clear proposal within 24 hours: three options, a timeline and outcomes stated honestly as ranges." },
  { n: "03", title: "Build", text: "Websites, brand, campaigns and content built by one team that talks to each other." },
  { n: "04", title: "Automate", text: "Chatbots, receptionists and workflows take over follow-ups, booking and reporting." },
  { n: "05", title: "Optimize", text: "We test, measure and refine every month. What works gets more budget." },
  { n: "06", title: "Grow", text: "A paid pilot rolls into a retainer once the agreed goal is hit. Then we scale." },
];

export const roadmapProducts = [
  { name: "SOVRA AI Audit", when: "Feb 2027", text: "Free website and growth audit. A first version is live on this site." },
  { name: "Royal Receptionist", when: "Apr 2027", text: "AI chat, messaging and voice receptionist, rented monthly." },
  { name: "AI Search Visibility", when: "May 2027", text: "Monthly AI Visibility Report: are ChatGPT and Gemini recommending you?" },
  { name: "Client Growth OS", when: "Jul 2027", text: "One branded dashboard for leads, ads, rankings and AI activity." },
  { name: "SOVRA Community", when: "Q2 2027", text: "Free n8n templates, prompt packs, guides and live workshops." },
];

export const faqs = [
  { q: "What does SOVRA DIGITAL actually do?", a: "One team handles your website, branding, content, SEO, ads and AI automation. Instead of separate deliverables, we build connected systems that attract customers, respond to leads and remove repetitive work." },
  { q: "How much does it cost?", a: "One-time projects start at $400–$500 (brand kit, landing page sprint) and retainers start at $150/month for the AI Care Plan. Our flagship Growth OS is $2,000–$4,500/month. Exact pricing depends on scope, and every proposal comes with three options." },
  { q: "Is ad spend included in PPC management?", a: "No. Ad spend is paid directly to Google, Meta or TikTok. Our management fee is $500–$1,500/month or 10–15% of spend." },
  { q: "How fast can you launch?", a: "A landing page sprint is delivered in 7 days. A Royal Receptionist chatbot uses a niche template and is designed for a 48-hour launch. Larger websites and stores are scoped in the proposal." },
  { q: "What is an AI receptionist?", a: "An assistant trained on your business that answers website chats, DMs and (optionally) phone calls 24/7, qualifies enquiries, books appointments and sends follow-ups. Your team stays in control and handles anything it can’t." },
  { q: "What is GEO / AI search optimisation?", a: "Generative Engine Optimisation helps your business become the answer that ChatGPT, Claude, Perplexity and Gemini cite. We structure your content and entity information and track your AI visibility monthly. Nobody can guarantee rankings or AI recommendations, and we won’t." },
  { q: "Do you work with businesses outside Pakistan?", a: "Yes, that’s our focus. We’re a young team building from Pakistan for businesses in the United States, United Kingdom, UAE and other international markets, and we offer English and Arabic AI assistants for the Gulf." },
  { q: "How do payments and contracts work?", a: "Projects are 50% upfront. Retainers are billed monthly in advance with a 3-month minimum. We often start with a 30-day paid pilot with a clear goal that rolls into the retainer if the goal is hit." },
];

export const tools = ["Shopify", "WordPress", "Google Ads", "Meta", "TikTok", "HubSpot", "Supabase", "OpenAI", "Claude", "n8n", "Make", "Zapier", "Cal.com", "Voiceflow", "Vapi", "Framer"];

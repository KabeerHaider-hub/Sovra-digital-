/**
 * ThronZ Digital service catalogue: the single source for service pages, the homepage,
 * the contact form and the chat assistant. Prices are starting prices in USD.
 */

export type Group = "Build" | "Commerce" | "Growth" | "Create";
export type Pkg = { name: string; for: string; price: number; billing: "one-time" | "monthly"; features: string[]; popular?: boolean };
export type ServiceDef = {
  slug: string;
  group: Group;
  icon: "globe" | "phone" | "layers" | "cpu" | "cart" | "store" | "search" | "target" | "megaphone" | "gem" | "book";
  title: string;
  short: string;
  headline: [string, string];
  intro: string;
  included: { t: string; d: string }[];
  process: string[];
  why: { t: string; d: string }[];
  packages: Pkg[];
  faqs: { q: string; a: string }[];
  note?: string;
};

export const groups: { id: Group; title: string; line: string }[] = [
  { id: "Build", title: "Build", line: "Websites, apps, software and AI that scale with you." },
  { id: "Commerce", title: "Commerce", line: "Stores and marketplaces that put products in front of buyers." },
  { id: "Growth", title: "Growth", line: "Search, ads and social that turn attention into revenue." },
  { id: "Create", title: "Create", line: "Brands and books people remember." },
];

export const services: ServiceDef[] = [
  {
    slug: "website-development",
    group: "Build",
    icon: "globe",
    title: "Website Design & Development",
    short: "Fast, modern websites designed around one job: turning visitors into enquiries and sales.",
    headline: ["Your website should", "sell while you sleep."],
    intro: "We plan, design and build websites that load fast, rank well and make the next step obvious. Clean code, a CMS your team can actually use, and every form, booking tool and tracking pixel wired in before launch.",
    included: [
      { t: "Strategy & sitemap", d: "Pages planned around what your buyers need to see before they act." },
      { t: "UI/UX design", d: "Custom layouts with clear hierarchy and calls to action." },
      { t: "Development", d: "Next.js, React or WordPress, chosen for your goals and budget." },
      { t: "Mobile-first", d: "Every page tested on phones, tablets and desktops." },
      { t: "Speed & Core Web Vitals", d: "Optimised images, code and hosting for quick loads." },
      { t: "Editable CMS", d: "Update text, images and posts without calling a developer." },
      { t: "Integrations", d: "Forms, CRM, booking, payments and analytics connected." },
      { t: "Launch & care", d: "Hosting, backups, security updates and fixes after go-live." },
    ],
    process: ["Discovery call", "Sitemap & wireframes", "Design", "Build & testing", "Launch & handover"],
    why: [
      { t: "Built to convert", d: "Layouts designed around enquiries and sales, not decoration." },
      { t: "SEO from day one", d: "Clean structure, metadata and schema baked in." },
      { t: "Modern stack", d: "Fast, secure technology that won't need a rebuild next year." },
      { t: "Lower cost", d: "Agency-grade work at startup-friendly prices." },
    ],
    packages: [
      { name: "Startup", for: "New businesses and simple sites", price: 209, billing: "one-time", features: ["Up to 5 pages", "Mobile-responsive design", "3 custom banners", "Contact form", "Basic SEO setup"] },
      { name: "Professional", for: "Small and growing businesses", price: 419, billing: "one-time", popular: true, features: ["Up to 10 unique pages", "CMS & admin panel", "On-page SEO", "Speed optimisation", "Google Analytics setup"] },
      { name: "Elite", for: "Service and booking businesses", price: 699, billing: "one-time", features: ["Up to 15 pages", "Online bookings & payments", "Blog & newsletter", "Search engine submission", "Lead capture forms"] },
      { name: "Enterprise", for: "Established organisations", price: 1099, billing: "one-time", features: ["Premium custom design", "Dedicated project manager", "Multilingual option", "Technical SEO setup", "Priority support"] },
      { name: "Custom Development", for: "Advanced requirements", price: 1749, billing: "one-time", features: ["Custom front end & back end", "Advanced features & filters", "Motion and animation", "Explainer video", "API integrations"] },
      { name: "B2B & B2C Portal", for: "Platforms and member portals", price: 3499, billing: "one-time", features: ["Custom business portal", "CRM & user roles", "Subscriptions & bookings", "Reporting dashboards", "Workflow automation"] },
    ],
    faqs: [
      { q: "How long does a website take?", a: "A Startup site usually takes 1 to 2 weeks. Larger builds are scheduled in your proposal once the scope is agreed." },
      { q: "Can I edit the website myself?", a: "Yes. From the Professional package up you get a CMS, and we show you how to use it." },
      { q: "Do you redesign existing websites?", a: "Yes. We can rebuild your current site on a faster stack and keep the content and rankings you already have." },
    ],
  },
  {
    slug: "mobile-app-development",
    group: "Build",
    icon: "phone",
    title: "Mobile App Development",
    short: "iOS, Android and cross-platform apps that feel smooth, stay secure and grow with your users.",
    headline: ["Apps your customers", "actually keep."],
    intro: "From first screen to App Store launch, we design and build mobile apps with Flutter, React Native or native code. You get a polished interface, a reliable backend and an admin panel to run it all.",
    included: [
      { t: "Product planning", d: "Features prioritised into a launchable first version." },
      { t: "UI/UX design", d: "Clickable prototypes before a line of code is written." },
      { t: "Cross-platform builds", d: "One codebase for iOS and Android where it makes sense." },
      { t: "Backend & APIs", d: "Secure servers, databases and integrations." },
      { t: "Logins & notifications", d: "Accounts, social login and push messages." },
      { t: "Payments & maps", d: "In-app payments, location and tracking features." },
      { t: "Admin dashboard", d: "Manage users, content and orders from the web." },
      { t: "Store launch", d: "App Store and Google Play submission handled." },
    ],
    process: ["Scope & prototype", "UI design", "Development sprints", "Testing on devices", "Store launch & support"],
    why: [
      { t: "Prototype first", d: "See and click your app before development starts." },
      { t: "Weekly builds", d: "Test progress on your own phone every sprint." },
      { t: "Scalable backend", d: "Built to handle growth without a rewrite." },
      { t: "Lower cost", d: "Full app teams at a fraction of typical agency rates." },
    ],
    packages: [
      { name: "Starter", for: "Simple app ideas and MVPs", price: 1749, billing: "one-time", features: ["Up to 8 screens", "Custom UI/UX design", "Login & push notifications", "iOS & Android", "30 days support"] },
      { name: "Professional", for: "Customer-facing business apps", price: 4199, billing: "one-time", popular: true, features: ["Up to 20 screens", "Payments & maps", "Admin dashboard", "Analytics", "60 days support"] },
      { name: "Business", for: "Advanced, scalable platforms", price: 6999, billing: "one-time", features: ["Custom backend", "Multiple user roles", "Real-time sync & tracking", "Third-party integrations", "Dedicated project support"] },
    ],
    faqs: [
      { q: "Do you build for both iOS and Android?", a: "Yes. Every package covers both platforms, usually from one cross-platform codebase." },
      { q: "Who owns the code?", a: "You do. The source code and store accounts are yours once the project is paid." },
      { q: "Can you publish the app for me?", a: "Yes. We prepare the listings and handle App Store and Google Play submission." },
    ],
  },
  {
    slug: "software-solutions",
    group: "Build",
    icon: "layers",
    title: "Software Solutions",
    short: "Custom CRM, POS, inventory and dashboard software that fits how your business really works.",
    headline: ["Software shaped", "around your business."],
    intro: "Spreadsheets and disconnected tools slow teams down. We build custom systems, from CRMs and POS to inventory and reporting, that put your data in one place and automate the repetitive steps.",
    included: [
      { t: "Process mapping", d: "We document how work flows today and where it breaks." },
      { t: "Custom modules", d: "Sales, inventory, purchasing, HR or anything you need." },
      { t: "Dashboards", d: "Live numbers for owners and managers." },
      { t: "Roles & permissions", d: "Everyone sees exactly what they should." },
      { t: "Approval workflows", d: "Requests and sign-offs that move automatically." },
      { t: "Cloud access", d: "Secure access from the office, home or phone." },
      { t: "Integrations", d: "Connect accounting, e-commerce and third-party APIs." },
      { t: "Training & support", d: "Onboarding for your team and ongoing maintenance." },
    ],
    process: ["Process audit", "Solution design", "Build in modules", "Data migration & testing", "Rollout & training"],
    why: [
      { t: "Fits your workflow", d: "Built around your process, not a generic template." },
      { t: "One source of truth", d: "No more copying data between tools." },
      { t: "Grows with you", d: "Add modules and locations as you expand." },
      { t: "Lower cost", d: "Custom software without enterprise price tags." },
    ],
    packages: [
      { name: "Starter", for: "Small teams and simple operations", price: 699, billing: "one-time", features: ["Core modules", "Admin dashboard", "User access management", "Cloud hosting setup", "Setup & training"] },
      { name: "Professional", for: "Businesses with multiple processes", price: 1749, billing: "one-time", popular: true, features: ["Multiple modules", "Inventory & purchasing", "Approval workflows", "Reports & exports", "Cloud access"] },
      { name: "Enterprise", for: "Multi-location operations", price: 3499, billing: "one-time", features: ["Fully custom platform", "Multi-location & warehouse", "API integrations", "Advanced reporting", "Ongoing maintenance"] },
    ],
    faqs: [
      { q: "Can you move our existing data over?", a: "Yes. We migrate data from spreadsheets or your old system as part of the rollout." },
      { q: "Is it cloud-based?", a: "Yes, by default. Your team can log in securely from anywhere." },
      { q: "Can we add features later?", a: "Yes. Systems are built in modules so new features can be added as you grow." },
    ],
  },
  {
    slug: "ai-automation",
    group: "Build",
    icon: "cpu",
    title: "AI & Automation",
    short: "AI agents, chatbots and automated workflows that answer leads instantly and give your team hours back.",
    headline: ["Let AI handle", "the busywork."],
    intro: "We set up AI assistants and automations that reply to customers in seconds, qualify leads, book appointments, update your CRM and send reports, so your team can focus on the work that needs a human.",
    included: [
      { t: "AI chatbots", d: "Trained on your website, services and FAQs." },
      { t: "AI agents", d: "Assistants that complete tasks, not just answer questions." },
      { t: "Lead capture & qualification", d: "Every enquiry collected, tagged and routed." },
      { t: "Booking automation", d: "Appointments scheduled straight into your calendar." },
      { t: "CRM & sales automation", d: "Follow-ups and pipeline updates without manual entry." },
      { t: "Email & marketing flows", d: "Nurture sequences that run on their own." },
      { t: "Reporting automation", d: "Weekly numbers delivered to your inbox." },
      { t: "Team training", d: "Your team learns to manage and improve the system." },
    ],
    process: ["Workflow audit", "Automation design", "Build & connect", "Test with real data", "Launch & optimise"],
    why: [
      { t: "Instant replies", d: "Leads get answers in seconds, day or night." },
      { t: "You stay in control", d: "Humans handle anything the AI can't." },
      { t: "Proven tools", d: "OpenAI, Claude, n8n, Make and Zapier, picked to fit your needs." },
      { t: "Lower cost", d: "Automation that pays for itself quickly." },
    ],
    packages: [
      { name: "AI Starter", for: "Small business automation", price: 699, billing: "one-time", features: ["AI chatbot setup", "Workflow automation", "Lead collection", "Calendar booking", "Team training"] },
      { name: "Business Automation", for: "Growing business operations", price: 1749, billing: "one-time", popular: true, features: ["CRM & sales automation", "AI customer support", "Marketing & email automation", "Reporting dashboard", "WhatsApp & DM bots"] },
      { name: "Enterprise AI", for: "Complex business systems", price: 4899, billing: "one-time", features: ["Custom AI agents", "Multi-department automation", "Data analytics dashboards", "Voice agent options", "Ongoing support"] },
    ],
    faqs: [
      { q: "Will the chatbot give wrong answers?", a: "It is trained only on your approved content and hands over to your team when it isn't sure." },
      { q: "Which tools do you use?", a: "We pick from OpenAI, Claude, n8n, Make, Zapier and your existing CRM, depending on what fits." },
      { q: "Are AI usage costs included?", a: "Setup is included. Monthly AI and software usage is billed by the providers and depends on volume." },
    ],
  },
  {
    slug: "ecommerce-development",
    group: "Commerce",
    icon: "cart",
    title: "E-Commerce Store Development",
    short: "Shopify and custom online stores with payments, inventory and automation wired in from day one.",
    headline: ["Online stores", "built to convert."],
    intro: "We build Shopify, WooCommerce and custom stores that look premium, load fast and make checkout effortless, with the inventory, shipping and marketing tools you need to run them.",
    included: [
      { t: "Store design", d: "A branded storefront that builds trust at first glance." },
      { t: "Product setup", d: "Catalogue, variants, images and collections." },
      { t: "Payments & checkout", d: "Secure gateways and a smooth checkout." },
      { t: "Shipping & tax", d: "Rates, zones and tax rules configured." },
      { t: "Search & filters", d: "Customers find the right product quickly." },
      { t: "Discounts & promotions", d: "Coupons, bundles and sale campaigns." },
      { t: "Inventory automation", d: "Stock, orders and suppliers kept in sync." },
      { t: "Analytics & tracking", d: "Pixels and reports ready for your ads." },
    ],
    process: ["Store planning", "Design", "Build & product upload", "Payment & checkout testing", "Launch & training"],
    why: [
      { t: "Conversion-focused", d: "Product pages and checkout designed to sell." },
      { t: "Platform experts", d: "Shopify, WooCommerce and custom builds." },
      { t: "Ready for marketing", d: "Tracking and feeds set up for ads from launch." },
      { t: "Lower cost", d: "Full store builds at a fraction of usual pricing." },
    ],
    packages: [
      { name: "Basic", for: "New online businesses", price: 699, billing: "one-time", features: ["Up to 100 products", "Payment gateway", "CMS & admin panel", "Mobile-responsive theme", "Launch support"] },
      { name: "Professional", for: "Growing e-commerce brands", price: 1199, billing: "one-time", popular: true, features: ["Unlimited products & pages", "Customer accounts", "Discounts & promotions", "Search & filtering", "Abandoned cart emails"] },
      { name: "Business", for: "Established brands", price: 2099, billing: "one-time", features: ["Multi-currency", "Complete brand design", "Packaging & catalogue design", "Advanced integrations", "Dedicated account manager"] },
      { name: "Automated Commerce", for: "High-volume sellers", price: 4899, billing: "one-time", features: ["Automated inventory", "Warehouse & multi-location", "Barcodes & purchase orders", "Forecasting & reports", "ERP connections"] },
    ],
    faqs: [
      { q: "Which platform should I use?", a: "Shopify suits most brands. We recommend WooCommerce or a custom build when you need special features." },
      { q: "Can you upload my products?", a: "Yes. Product upload is included up to each package's limit." },
      { q: "Are platform fees included?", a: "No. Shopify plans, apps and payment fees are paid directly to the providers." },
    ],
  },
  {
    slug: "marketplace-management",
    group: "Commerce",
    icon: "store",
    title: "Marketplace Management",
    short: "Amazon, Walmart, eBay and TikTok Shop run end to end: listings, operations, ads and account health.",
    headline: ["Sell everywhere", "your buyers shop."],
    intro: "We manage your marketplace accounts day to day: optimised listings, inventory, orders, customer messages and account health. You get a monthly report and a plan to grow sales across every channel.",
    included: [
      { t: "Account setup", d: "Seller accounts, brand registry and store pages." },
      { t: "Listing optimisation", d: "Titles, bullets, images and keywords that rank." },
      { t: "Inventory & orders", d: "Stock levels and fulfilment kept on track." },
      { t: "Account health", d: "Metrics monitored and issues fixed fast." },
      { t: "Customer support", d: "Buyer messages and returns handled." },
      { t: "Marketplace ads", d: "Sponsored campaigns managed for profit." },
      { t: "Product research", d: "Private label, wholesale and dropshipping guidance." },
      { t: "Monthly reporting", d: "Sales, ad spend and next steps in one report." },
    ],
    process: ["Account audit", "Listing optimisation", "Operations setup", "Ads & promotions", "Monthly review"],
    why: [
      { t: "Multi-channel", d: "Amazon, Walmart, eBay and TikTok Shop under one team." },
      { t: "Account safety", d: "Health metrics watched every week." },
      { t: "Clear reporting", d: "You always know what was done and why." },
      { t: "Lower cost", d: "Full management for less than one in-house hire." },
    ],
    packages: [
      { name: "Starter", for: "New marketplace sellers", price: 349, billing: "monthly", features: ["1 marketplace", "Up to 50 listings", "Listing optimisation", "Order & inventory handling", "Monthly report"] },
      { name: "Professional", for: "Growing multi-channel sellers", price: 699, billing: "monthly", popular: true, features: ["Up to 2 marketplaces", "Up to 150 listings", "Account health monitoring", "Customer support management", "Monthly strategy review"] },
      { name: "Business", for: "Established multi-channel brands", price: 1049, billing: "monthly", features: ["Amazon, eBay, Walmart & TikTok Shop", "High-volume catalogues", "Marketplace ads management", "Dedicated account manager", "Detailed reporting"] },
    ],
    faqs: [
      { q: "Is ad spend included?", a: "No. Ad spend is paid directly to the marketplace. Our fee covers management." },
      { q: "Can you take over an existing account?", a: "Yes. We start with an audit and fix any listing or health issues first." },
      { q: "Is there a contract?", a: "Monthly plans run month to month after an initial 3-month period." },
    ],
    note: "Ad spend is paid directly to the marketplace and is separate from our fee.",
  },
  {
    slug: "seo-services",
    group: "Growth",
    icon: "search",
    title: "SEO Services",
    short: "Technical, on-page, off-page and local SEO, plus AI-search visibility, for traffic that keeps compounding.",
    headline: ["Get found on Google", "and in AI answers."],
    intro: "We fix the technical issues holding your site back, optimise every important page, build authority and track whether ChatGPT, Gemini and Perplexity mention you. Every month you see exactly what changed.",
    included: [
      { t: "Technical audit", d: "Crawl errors, speed, indexing and structure fixed." },
      { t: "Keyword research", d: "Terms your buyers actually search for." },
      { t: "On-page SEO", d: "Titles, content, headings and internal links." },
      { t: "Local SEO", d: "Google Business Profile and local citations." },
      { t: "Link building", d: "Quality backlinks that build authority." },
      { t: "Content support", d: "Blog posts and landing pages that rank." },
      { t: "AI search visibility", d: "Structured data and tracking for AI answers." },
      { t: "Monthly reporting", d: "Rankings, traffic and next steps." },
    ],
    process: ["SEO audit", "Keyword & content plan", "On-page fixes", "Authority building", "Monthly reporting"],
    why: [
      { t: "Transparent work", d: "A clear log of every change we make." },
      { t: "AI-search ready", d: "Optimised for Google and AI assistants." },
      { t: "Honest promises", d: "Nobody can guarantee rankings, and we won't." },
      { t: "Lower cost", d: "Full SEO programmes at accessible monthly prices." },
    ],
    packages: [
      { name: "Basic", for: "Small and local websites", price: 589, billing: "monthly", features: ["Technical audit", "On-page & off-page SEO", "Schema & Search Console", "Local SEO setup", "Monthly report"] },
      { name: "Professional", for: "Growing businesses", price: 1099, billing: "monthly", popular: true, features: ["Keyword mapping", "Technical SEO fixes", "Page speed optimisation", "Content recommendations", "Monthly progress report"] },
      { name: "Elite", for: "Competitive markets", price: 1499, billing: "monthly", features: ["Full SEO audit", "Link-building strategy", "Competitor gap analysis", "Blog & content support", "AI search visibility tracking"] },
    ],
    faqs: [
      { q: "How long until I see results?", a: "Most sites see movement in 2 to 3 months, with stronger results building over 6 to 12 months." },
      { q: "Do you guarantee first place on Google?", a: "No. Nobody honest can. We guarantee the work, the reporting and our effort." },
      { q: "What is AI search visibility?", a: "We structure your content so AI assistants can understand and cite your business, and we track when they do." },
    ],
  },
  {
    slug: "ppc-paid-advertising",
    group: "Growth",
    icon: "target",
    title: "PPC & Paid Advertising",
    short: "Google, Meta, TikTok and shopping campaigns managed for return on ad spend, not vanity clicks.",
    headline: ["Ads that pay", "for themselves."],
    intro: "We plan, launch and manage paid campaigns across Google, Meta, TikTok and Amazon with clean conversion tracking, steady creative testing and reports you can read in two minutes.",
    included: [
      { t: "Account audit", d: "Find wasted spend and missed opportunities." },
      { t: "Campaign strategy", d: "The right channels, audiences and budget split." },
      { t: "Conversion tracking", d: "Pixels, tags and events set up correctly." },
      { t: "Search & shopping", d: "Google Search, Shopping and Performance Max." },
      { t: "Social ads", d: "Meta and TikTok campaigns with fresh creatives." },
      { t: "Retargeting", d: "Bring back visitors who didn't buy." },
      { t: "Landing pages", d: "Pages built to convert ad traffic." },
      { t: "Weekly optimisation", d: "Bids, budgets and creatives refined every week." },
    ],
    process: ["Audit & goals", "Tracking setup", "Campaign launch", "Test & optimise", "Scale what works"],
    why: [
      { t: "Profit-focused", d: "We optimise for sales and leads, not clicks." },
      { t: "Clean data", d: "Accurate tracking before a dollar is spent." },
      { t: "Creative testing", d: "New ad angles tested every month." },
      { t: "Lower cost", d: "Expert management at lower monthly fees." },
    ],
    packages: [
      { name: "Basic", for: "Small advertising budgets", price: 979, billing: "monthly", features: ["Account audit", "Campaign setup", "Conversion tracking", "1 to 2 platforms", "Dedicated campaign manager"] },
      { name: "Professional", for: "Growing e-commerce brands", price: 2799, billing: "monthly", popular: true, features: ["Search, shopping & display", "Merchant Center & feeds", "Landing page production", "Retargeting", "Bi-weekly reports"] },
      { name: "Elite", for: "High-growth businesses", price: 4899, billing: "monthly", features: ["Full-funnel strategy", "Landing page A/B testing", "Budget scaling plan", "Senior campaign manager", "Detailed reporting"] },
    ],
    faqs: [
      { q: "Is ad spend included?", a: "No. Ad spend is paid directly to Google, Meta or TikTok. Our fee covers strategy and management." },
      { q: "What budget do I need?", a: "We recommend at least $500 a month in ad spend to gather useful data, but we'll advise based on your market." },
      { q: "Do I keep my ad accounts?", a: "Yes. Campaigns run in accounts you own, so you never lose your data." },
    ],
    note: "Ad spend is paid directly to the platforms and is separate from our fee.",
  },
  {
    slug: "social-media-marketing",
    group: "Growth",
    icon: "megaphone",
    title: "Social Media Marketing",
    short: "Content, community and campaigns that grow awareness, engagement and sales on every platform.",
    headline: ["Show up every day,", "without the stress."],
    intro: "We plan your content, design the posts, write the captions and manage your community on Instagram, Facebook, TikTok and LinkedIn, then report what's working and double down on it.",
    included: [
      { t: "Social strategy", d: "Goals, audience and content pillars defined." },
      { t: "Content calendar", d: "A month of posts planned in advance." },
      { t: "Custom creatives", d: "Branded graphics, carousels and reels." },
      { t: "Captions & hashtags", d: "Copy written for each platform." },
      { t: "Scheduling", d: "Posts published at the best times." },
      { t: "Community management", d: "Comments and messages answered." },
      { t: "Competitor analysis", d: "Learn from what works in your market." },
      { t: "Monthly report", d: "Reach, engagement and growth explained." },
    ],
    process: ["Brand & audience review", "Content strategy", "Create & approve", "Publish & engage", "Report & refine"],
    why: [
      { t: "Consistent posting", d: "Your feed stays active every week." },
      { t: "On-brand design", d: "Every post looks like it belongs to you." },
      { t: "You approve first", d: "Nothing goes live without your sign-off." },
      { t: "Lower cost", d: "A full social team for less than one hire." },
    ],
    packages: [
      { name: "Startup", for: "Startups and new brands", price: 309, billing: "monthly", features: ["3 posts per week", "Custom post creatives", "Captions & hashtags", "2 platforms", "Monthly report"] },
      { name: "Professional", for: "Growing businesses", price: 699, billing: "monthly", popular: true, features: ["5 posts per week", "Reels & short videos", "Comment & message management", "Competitor analysis", "Monthly report"] },
      { name: "Plus", for: "Established brands", price: 1049, billing: "monthly", features: ["Up to 10 posts per week", "Multi-platform management", "Community engagement", "Campaign planning", "Monthly strategy review"] },
    ],
    faqs: [
      { q: "Which platforms do you manage?", a: "Instagram, Facebook, TikTok, LinkedIn, X and Pinterest, depending on your package." },
      { q: "Do I approve posts before they go live?", a: "Yes. You review each month's content calendar before anything is published." },
      { q: "Is paid promotion included?", a: "Boosting budgets are separate. Our PPC service can manage paid social campaigns too." },
    ],
  },
  {
    slug: "branding-creative",
    group: "Create",
    icon: "gem",
    title: "Branding & Creative",
    short: "Logos, identities, packaging and motion that make your brand look established from day one.",
    headline: ["A brand people", "remember."],
    intro: "We create identities with presence: strategy, logo, colours, typography and the templates that keep everything consistent across your website, packaging, social media and ads.",
    included: [
      { t: "Brand strategy", d: "Positioning, personality and messaging." },
      { t: "Logo design", d: "Multiple concepts refined into one mark." },
      { t: "Colour & typography", d: "A palette and type system that fit your brand." },
      { t: "Brand guidelines", d: "Rules so everything stays consistent." },
      { t: "Stationery", d: "Business cards, letterheads and email signatures." },
      { t: "Social media kit", d: "Templates for posts, stories and covers." },
      { t: "Packaging & print", d: "Labels, boxes and catalogues." },
      { t: "Motion & video", d: "Logo animations and explainer videos." },
    ],
    process: ["Discovery", "Moodboards", "Concepts", "Refinement", "Final files & guidelines"],
    why: [
      { t: "Strategy first", d: "Design grounded in who you sell to." },
      { t: "Revisions included", d: "We refine until it feels right." },
      { t: "Full ownership", d: "All source files are yours." },
      { t: "Lower cost", d: "Premium identity work at accessible prices." },
    ],
    packages: [
      { name: "Brand Starter", for: "New businesses", price: 279, billing: "one-time", features: ["3 logo concepts", "Colours & typography", "Business card design", "Social profile images", "Final files in all formats"] },
      { name: "Professional", for: "Growing brands", price: 629, billing: "one-time", popular: true, features: ["Complete brand identity", "Brand guidelines", "Stationery set", "Social media kit", "Revision rounds included"] },
      { name: "Business Creative", for: "Established companies", price: 1049, billing: "one-time", features: ["Advanced identity system", "Packaging & catalogue design", "Explainer video", "Advertising creatives", "Brand launch kit"] },
    ],
    faqs: [
      { q: "How many logo options will I see?", a: "Every package starts with multiple concepts, and we refine your favourite." },
      { q: "Do I own the final designs?", a: "Yes. You receive all source files and full ownership." },
      { q: "Can you refresh an existing brand?", a: "Yes. We can modernise your current identity while keeping what customers recognise." },
    ],
  },
  {
    slug: "ebook-writing-publishing",
    group: "Create",
    icon: "book",
    title: "eBook Writing & Publishing",
    short: "Ghostwriting, editing, covers, formatting and distribution, from first idea to published book.",
    headline: ["From idea", "to published author."],
    intro: "Our writers, editors and designers turn your idea into a professionally written, beautifully designed book, then publish it on Amazon Kindle and other major platforms under your name.",
    included: [
      { t: "Ghostwriting", d: "Experienced writers who capture your voice." },
      { t: "Outline & research", d: "Structure planned before writing begins." },
      { t: "Editing & proofreading", d: "Clean, polished manuscripts." },
      { t: "Cover design", d: "Covers that stand out in the store." },
      { t: "Formatting", d: "Ebook, print and audiobook-ready files." },
      { t: "Publishing", d: "Amazon KDP and other platforms handled." },
      { t: "Author branding", d: "Author website and profiles." },
      { t: "Book marketing", d: "Launch plan to get your first readers." },
    ],
    process: ["Idea & outline", "Writing", "Editing", "Design & formatting", "Publishing & launch"],
    why: [
      { t: "Your name, your rights", d: "You keep full ownership and royalties." },
      { t: "Dedicated team", d: "Writer, editor and designer on every book." },
      { t: "Wide distribution", d: "Published across the platforms readers use." },
      { t: "Lower cost", d: "Full publishing packages for less." },
    ],
    packages: [
      { name: "Silver", for: "First-time authors", price: 1899, billing: "one-time", features: ["Up to 150 pages", "Editing & proofreading", "Cover design", "Up to 5 platforms", "Full ownership"] },
      { name: "Gold", for: "Professional authors", price: 3299, billing: "one-time", popular: true, features: ["Up to 200 pages", "Plot & character development", "Print-ready formatting", "Up to 15 platforms", "Dedicated project team"] },
      { name: "Platinum", for: "Complete author launch", price: 6099, billing: "one-time", features: ["Up to 300 pages", "Audiobook production", "Author website", "Book marketing launch", "Up to 25 platforms"] },
    ],
    faqs: [
      { q: "Will the book be published under my name?", a: "Yes. You are the author, and you keep all rights and royalties." },
      { q: "How long does it take?", a: "Most books take 6 to 12 weeks depending on length and revisions." },
      { q: "Can you work from my notes or recordings?", a: "Yes. We can write from notes, interviews, recordings or a rough draft." },
    ],
  },
];

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
export const fromPrice = (s: ServiceDef) => Math.min(...s.packages.map((p) => p.price));
export const priceLabel = (s: ServiceDef) => `From ${usd(fromPrice(s))}${s.packages[0].billing === "monthly" ? "/mo" : ""}`;
export const getService = (slug: string) => services.find((s) => s.slug === slug);

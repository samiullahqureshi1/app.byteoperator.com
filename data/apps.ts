export interface AppFeature {
  title: string;
  description: string;
}

export interface AppPricingTier {
  name: string;
  price: string;
  frequency: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}


export interface SoftwareApp {
  id: string;
  name: string;
  slug: string;
  badge: string;
  tagline: string;
  shortDescription: string;
  description: string;
  platform: string;
  category: string;
  status: "in_review" | "live" | "development";
  statusText: string;
  shopifyStoreUrl?: string; // install URL when available
  productWebsite?: string; // optional dedicated subdomain/product site
  externalActionLabel?: string;
  iconPath: string;
  showcaseImage: string;
  ratingNotice?: string;
  keyFeatures: string[];
  detailedFeatures: AppFeature[];
  corePanels: {
    panel1: {
      title: string;
      subtitle: string;
      description: string;
      points: string[];
      badge: string;
    };
    panel2: {
      title: string;
      subtitle: string;
      description: string;
      points: string[];
      badge: string;
    };
  };
  pricingSummary?: AppPricingTier[];
}

export const appsData: SoftwareApp[] = [
  {
    id: "saleloop",
    name: "SaleLoop",
    slug: "saleloop",
    badge: "Featured App",
    tagline: "Quantity Breaks, Volume Discounts & Subscribe & Save",
    shortDescription:
      "Increase order value with quantity discounts and encourage repeat purchases with flexible subscriptions—all from one Shopify app.",
    description:
      "SaleLoop combines two essential revenue-generating mechanisms for Shopify merchants: tiered volume discounts that incentivize higher order quantities, and seamless recurring subscriptions that drive predictable monthly recurring revenue.",
    platform: "Shopify",
    category: "Quantity Discounts & Subscriptions",
    status: "in_review",
    statusText: "Coming Soon — Under Shopify Review",
    iconPath: "/images/saleloop-icon.svg",
    showcaseImage: "/images/saleloop-showcase.jpg",
    keyFeatures: [
      "Quantity Breaks & Volume Discounts",
      "Subscribe & Save Subscriptions",
      "Tiered pricing tables & widgets",
      "Automatic discounts at Shopify Checkout",
      "Self-service customer subscription management",
      "Skip, pause, resume & cancel controls",
    ],
    detailedFeatures: [
      {
        title: "Tiered Pricing & Quantity Breaks",
        description:
          "Configure flexible threshold tiers (e.g., Buy 2 get 10% off, Buy 4 get 20% off) with percentage or flat amount discounts directly displayed on product pages.",
      },
      {
        title: "Customizable On-Page Widgets",
        description:
          "Match your store's branding seamlessly with granular typography, color, corner radius, and layout controls that render smoothly without slowing page loads.",
      },
      {
        title: "Native Shopify Checkout Integration",
        description:
          "Discounts apply automatically and cleanly via Shopify's checkout engine, preserving native compatibility with standard payment gateways and analytics.",
      },
      {
        title: "Subscribe & Save Frequency Options",
        description:
          "Enable shoppers to subscribe to their favorite replenishable products with configurable delivery frequencies (weekly, bi-weekly, monthly, quarterly).",
      },
      {
        title: "Self-Service Customer Management",
        description:
          "Empower customers to manage their own recurring orders through an intuitive portal where they can skip shipments, change frequencies, or update payment methods.",
      },
      {
        title: "Lightweight & Merchant-Friendly",
        description:
          "Zero script bloat, no code modifications required, and straightforward setup designed to be up and running within minutes.",
      },
    ],
    corePanels: {
      panel1: {
        title: "Sell More Per Order",
        subtitle: "Volume Discounts & Quantity Breaks",
        description:
          "Create compelling volume discount offers that encourage customers to purchase larger quantities in a single transaction, directly boosting your Average Order Value (AOV).",
        badge: "Average Order Value",
        points: [
          "Percentage and fixed-amount quantity discounts",
          "Visual tiered pricing tables on product pages",
          "Customizable discount badges and callout text",
          "Automatic checkout application without manual promo codes",
        ],
      },
      panel2: {
        title: "Bring Customers Back",
        subtitle: "Subscribe & Save Subscriptions",
        description:
          "Offer flexible subscription plans that turn one-time buyers into loyal repeat subscribers, establishing a predictable stream of recurring revenue.",
        badge: "Customer Retention",
        points: [
          "Subscribe & Save purchase incentives with custom discounts",
          "Flexible subscription delivery frequencies",
          "Clean customer portal to skip, pause, resume, and cancel",
          "Integrated email notifications for upcoming renewal charges",
        ],
      },
    },
    
    pricingSummary: [
      {
        name: "Free / Development",
        price: "$0",
        frequency: "forever on dev stores",
        description: "Perfect for testing and configuring in your Shopify partner or development store.",
        features: [
          "All Volume Discount features",
          "All Subscribe & Save features",
          "Full widget customization",
          "Standard email support",
        ],
      },
      {
        name: "Growth Plan",
        price: "$19",
        frequency: "/ month",
        isPopular: true,
        description: "Everything you need to scale volume discounts and subscriptions on your live store.",
        features: [
          "Unlimited Quantity Breaks & tiers",
          "Unlimited active subscriptions",
          "Custom CSS & theme styling",
          "Self-service customer portal",
          "Priority merchant support",
          "Zero additional commission on orders",
        ],
      },
    ],
  },
  {
    id: "countless-options",
    name: "Countless Options",
    slug: "countless-options",
    badge: "Product Options",
    tagline: "Shopify stops at three options. You don't have to.",
    shortDescription:
      "Add engraving, gift wrap, custom text, swatches, conditional logic, and paid add-ons to any Shopify product. Live pricing carries through to checkout—no variants, no code.",
    description:
      "Countless Options lets Shopify merchants go far beyond Shopify's built-in 3-option limit. Keep size and color as native variants while managing unlimited customization fields—swatches, dropdowns, dates, text inputs, conditional follow-ups, and flat, per-unit, or per-letter paid add-ons—directly in clean option sets.",
    platform: "Shopify",
    category: "Product Options & Paid Add-Ons",
    status: "live",
    statusText: "Live on Shopify App Store",
    shopifyStoreUrl: "https://apps.shopify.com/countless-options",
    externalActionLabel: "Install on Shopify App Store",
    iconPath: "/images/countless-options-icon.svg",
    showcaseImage: "/images/countless-showcase-v2.jpg",
    keyFeatures: [
      "Unlimited options: swatches, buttons, dropdowns, dates & text",
      "Conditional logic — hidden fields are never charged",
      "Paid add-ons: flat, per unit, or per letter pricing",
      "Every answer & charge carries from cart to order",
      "12 ready-to-use industry templates included",
      "Theme app block — live in 3 steps with zero code edits",
    ],
    detailedFeatures: [
      {
        title: "Unlimited Product Options Without Variant Bloat",
        description:
          "Keep core options like size and color as native Shopify variants, and attach unlimited swatches, pill buttons, dropdowns, checkboxes, text inputs, and date pickers via flexible option sets.",
      },
      {
        title: "Smart Conditional Logic",
        description:
          "Reveal follow-up inputs only when an earlier customer selection calls for them—like showing an engraving text field only when Engraving is ticked. Hidden fields are never charged.",
      },
      {
        title: "Flexible Paid Add-On Pricing",
        description:
          "Configure flat add-on fees (e.g., Gift box +$5), per-unit multipliers (e.g., 12 stems × $3 = +$36), or per-letter pricing. Product totals update live as shoppers customize.",
      },
      {
        title: "Seamless Cart-to-Order Fulfillment",
        description:
          "Every customer answer and add-on charge carries cleanly through the product page, cart, and Shopify checkout directly onto the fulfillment order.",
      },
      {
        title: "12 Ready-to-Use Templates",
        description:
          "Start fast with pre-built templates for engraved jewelry, custom apparel, gift wrapping, made-to-measure curtains, custom cakes, personalized prints, monogram embroidery, pet ID tags, and more.",
      },
      {
        title: "Theme App Block, Zero Theme Code Edits",
        description:
          "Built for Online Store 2.0. Assign option sets by product, collection, tag, or category, then drop the Product Options block straight into your Shopify Theme Editor.",
      },
    ],
    corePanels: {
      panel1: {
        title: "Unlimited Customization",
        subtitle: "Option Sets & Conditional Logic",
        description:
          "Build rich product personalization flows using swatches, buttons, dropdowns, dates, and custom text while showing follow-up fields only when relevant.",
        badge: "Storefront Experience",
        points: [
          "Color swatches, pill buttons, dropdowns, checkboxes, dates & text",
          "Conditional show/hide rules keep product pages clean",
          "Assign sets by product, collection, tag, or category",
          "12 ready-to-use templates to launch in minutes",
        ],
      },
      panel2: {
        title: "Live Paid Add-Ons",
        subtitle: "Cart-to-Order Pricing Engine",
        description:
          "Monetize customization effortlessly with flat, per-unit, or per-letter add-on pricing that calculates live and carries straight through checkout.",
        badge: "Higher Order Value",
        points: [
          "Flat fees, per-unit multipliers, and per-letter charges",
          "Live total calculation directly on the product page",
          "Hidden conditional fields are never charged",
          "All customer selections saved cleanly on every Shopify order",
        ],
      },
    },
  },
  {
    id: "collabix",
    name: "Collabix",
    slug: "collabix",
    badge: "SaaS Platform",
    tagline: "Run projects. Track time with proof of work. Manage team capacity.",
    shortDescription:
      "The all-in-one agency operations platform to manage client deliverables, capture desktop proof-of-work screenshots, balance workload heatmaps, and collaborate in real time without tool sprawl.",
    description:
      "Collabix is an independent Web & Desktop SaaS platform built by ByteOperator for modern agencies and service teams. It unifies project boards, sprint milestones, Collabix AI & MCP workflow scaffolding, lightweight desktop time tracking with 10-minute proof-of-work diaries, live capacity heatmaps, and client project channels in one workspace.",
    platform: "Web & Desktop SaaS",
    category: "Agency Operations & Time Tracking",
    status: "live",
    statusText: "Live — Free Forever Plan Available",
    productWebsite: "https://thecollabix.com/",
    externalActionLabel: "Visit Collabix",
    iconPath: "/images/collabix-icon.png",
    showcaseImage: "/images/collabix-showcase-v2.jpg",
    keyFeatures: [
      "Kanban boards, sprint milestones, subtasks, checklists & intake forms",
      "Desktop time tracker with 10-min proof-of-work screenshots & work diary",
      "Live team capacity heatmaps, utilization tracking & retainer health",
      "Collabix AI & Model Context Protocol (MCP) project scaffolding",
      "Real-time direct chat, project channels & role-based client access",
      "Idle & sleep detection with automatic active & overtime tracking",
    ],
    detailedFeatures: [
      {
        title: "Agency Command Center",
        description:
          "Monitor active projects, open tasks, logged hours, available team capacity, project status breakdowns, and recent activity from one executive dashboard.",
      },
      {
        title: "Kanban Boards, Milestones & Collabix AI / MCP",
        description:
          "Turn client scopes into structured sprint roadmaps, Kanban pipelines, and checklists in seconds with built-in Collabix AI and Model Context Protocol (MCP) agents.",
      },
      {
        title: "Lightweight Desktop Tracker & Proof of Work",
        description:
          "Track billable hours automatically via the native desktop app with 10-minute work diary screenshots, idle & sleep detection, and active/overtime breakdowns.",
      },
      {
        title: "Live Team Capacity & Workload Heatmaps",
        description:
          "Spot overloaded team members, upcoming burnout risks, overdue milestones, and retainer budget overruns before they affect client delivery.",
      },
      {
        title: "Client Collaboration & Scoped Project Channels",
        description:
          "Collaborate with clients and guests inside dedicated project channels with granular role-based permissions and transparent proof-of-work billing confidence.",
      },
      {
        title: "All-in-One Workspace Without Tool Sprawl",
        description:
          "Replace separate task trackers, time apps, capacity spreadsheets, and client chat tools with one cohesive web and desktop operations platform.",
      },
    ],
    corePanels: {
      panel1: {
        title: "Structure Every Project",
        subtitle: "Kanban, Milestones & AI Scaffolding",
        description:
          "Organize client deliverables with agile Kanban boards, sprint milestones, checklists, and Collabix AI / MCP agents that scaffold structured plans in seconds.",
        badge: "Project Delivery",
        points: [
          "Kanban boards, custom stage pipelines, subtasks & checklists",
          "Sprint milestones synced directly with tracked billable hours",
          "Collabix AI & MCP agents for instant scope-to-plan scaffolding",
          "Client intake forms and live deliverable approval workflows",
        ],
      },
      panel2: {
        title: "Proof of Work & Capacity",
        subtitle: "Desktop Tracker & Workload Heatmaps",
        description:
          "Give clients 100% billing transparency while keeping your agency balanced with real-time bandwidth heatmaps and automated desktop work diaries.",
        badge: "Operations & Billing",
        points: [
          "Lightweight desktop tracker with 10-minute proof screenshots",
          "Automatic idle & sleep detection plus active/overtime tracking",
          "Weekly team capacity heatmaps showing booked vs. available hours",
          "Dedicated project channels & granular client/guest permissions",
        ],
      },
    },
  },
  {
    id: "replex-engine",
    name: "Replex Engine",
    slug: "replex-engine",
    badge: "Lead Automation",
    tagline: "Automate your lead replies. Never miss a lead again.",
    shortDescription:
      "AI-powered email and lead reply automation built for IT agencies and Shopify Partners. Build visual no-code flows to detect intent, reply in seconds, apply smart delays, and run automated follow-ups.",
    description:
      "Replex Engine turns your agency inbox into an automated 24/7 sales workflow. Built for IT agencies and Shopify Partners, it connects to your lead inbox or forwarding address, detects customer intent and urgency with AI, sends instant contextual replies in seconds, and continues timed follow-up sequences automatically—without writing a single line of code.",
    platform: "Web SaaS Platform",
    category: "Email & Lead Automation for IT Agencies",
    status: "live",
    statusText: "Live — Free to Start (No Credit Card Required)",
    productWebsite: "https://replexengine.com/",
    externalActionLabel: "Visit replexengine.com",
    iconPath: "/images/replex-icon.svg",
    showcaseImage: "/images/replex-showcase.svg",
    keyFeatures: [
      "Visual no-code automation builder for agency lead workflows",
      "Instant AI lead replies in seconds — never miss a lead across timezones",
      "AI intent, urgency, lead scoring & customer context detection",
      "Smart delays & automated multi-step email follow-up sequences",
      "One-click inbox or forwarding address connection for IT agencies",
      "Auto-pause sequences the moment a prospect replies",
    ],
    detailedFeatures: [
      {
        title: "No-Code Visual Automation Flows",
        description:
          "Design end-to-end agency lead pipelines visually—connect triggers, AI intent classifiers, instant responses, and timed delays without writing code.",
      },
      {
        title: "Instant AI Replies (24/7 Coverage)",
        description:
          "Respond to high-intent Shopify Partner and IT agency inquiries in seconds, even overnight or across international timezones (US, UK, Germany, Canada, Australia).",
      },
      {
        title: "AI Intent, Urgency & Lead Scoring",
        description:
          "Automatically analyze incoming inquiries to detect project scope, urgency, template match, and lead fit score so your sales team focuses on winning deals.",
      },
      {
        title: "Smart Delays & Automated Follow-Ups",
        description:
          "Apply business-hour delays and schedule multi-step follow-up sequences that automatically stop the moment a prospect responds.",
      },
      {
        title: "Frictionless Inbox Connection",
        description:
          "Connect your agency lead inbox or forwarding address in minutes—turning shared inboxes into structured, accountable sales pipelines.",
      },
      {
        title: "Built for IT Agencies & Shopify Partners",
        description:
          "Tailored specifically for agency sales teams handling technical RFPs, directory inquiries, and custom development leads.",
      },
    ],
    corePanels: {
      panel1: {
        title: "Capture & Understand",
        subtitle: "Inbox Sync & AI Intent Engine",
        description:
          "Turn every inbound agency inquiry into a qualified opportunity by detecting intent, urgency, and context the moment an email lands.",
        badge: "Lead Qualification",
        points: [
          "Connect lead inboxes or forwarding addresses in minutes",
          "AI detects project scope, urgency, and customer context",
          "Automatic template matching and lead fit scoring",
          "24/7 coverage across global client timezones",
        ],
      },
      panel2: {
        title: "Reply & Convert",
        subtitle: "Visual Flows & Timed Follow-Ups",
        description:
          "Reply in seconds and nurture every prospect with smart delays and automated follow-up sequences that never drop a deal.",
        badge: "Sales Automation",
        points: [
          "Visual no-code workflow builder with triggers & delays",
          "Instant personalized replies with calendar & portfolio links",
          "Multi-step automated follow-up sequences",
          "Auto-stops immediately when a prospect replies",
        ],
      },
    },
  },
  {
    id: "speedifyai",
    name: "SpeedifyAI: Boost SEO & Speed",
    slug: "speedifyai",
    badge: "SEO & Speed",
    tagline: "Boost your Shopify store speed instantly with AI.",
    shortDescription:
      "AI-powered Shopify page speed and SEO optimizer. Run instant mobile & desktop speed tests, get personalized AI recommendations, and automatically optimize images, scripts, and apps—no coding needed.",
    description:
      "SpeedifyAI: Boost SEO & Speed helps Shopify merchants eliminate storefront sluggishness and climb organic search rankings effortlessly. Run instant page speed tests, apply AI-powered smart recommendations across images, scripts, and third-party apps, and deliver a faster mobile and desktop shopping experience that improves add-to-cart rate and engagement.",
    platform: "Shopify",
    category: "AI Page Speed & SEO Optimization",
    status: "live",
    statusText: "Live on Shopify App Store",
    shopifyStoreUrl: "https://apps.shopify.com/ai-page-speed-optimizer",
    externalActionLabel: "Install on Shopify App Store",
    iconPath: "/images/speedifyai-icon.png",
    showcaseImage: "/images/speedifyai-showcase.svg",
    keyFeatures: [
      "Run instant mobile & desktop Shopify page speed tests",
      "AI-powered smart recommendations & personalized speed fixes",
      "Automatically optimize images, scripts & third-party apps",
      "Improve Core Web Vitals & SEO with zero coding needed",
      "Smooth storefront navigation for better shopping flow",
      "Higher add-to-cart rate & active customer engagement",
    ],
    detailedFeatures: [
      {
        title: "Instant Page Speed Testing",
        description:
          "Run real-time mobile and desktop speed diagnostics across your homepage, collection pages, and product pages to identify exact load bottlenecks.",
      },
      {
        title: "AI-Powered Smart Recommendations",
        description:
          "Receive tailored, actionable speed fixes prioritized by real storefront impact—no developer or manual code auditing required.",
      },
      {
        title: "Automated Image, Script & App Optimization",
        description:
          "Compress heavy product imagery, defer render-blocking JavaScript, and reduce third-party app drag automatically without touching Liquid files.",
      },
      {
        title: "Stronger Organic SEO & Core Web Vitals",
        description:
          "Faster Largest Contentful Paint (LCP) and responsive interactions help Shopify stores pass Google Core Web Vitals and rank higher organically.",
      },
      {
        title: "Mobile & Desktop Shopping Flow",
        description:
          "Deliver smooth page transitions and instant tap responsiveness across phones and desktops so shoppers never bounce while waiting.",
      },
      {
        title: "Higher Add-to-Cart Rate & Sales",
        description:
          "Keep customers active on your store longer and convert more traffic into completed checkouts through effortless performance gains.",
      },
    ],
    corePanels: {
      panel1: {
        title: "Instant AI Speed Fixes",
        subtitle: "Diagnostics & Automated Optimization",
        description:
          "Analyze your Shopify store in seconds and let AI automatically optimize heavy images, scripts, and app assets with zero coding.",
        badge: "Store Performance",
        points: [
          "Instant mobile & desktop page speed testing",
          "Personalized AI speed & SEO recommendations",
          "Automated image, script & third-party app optimization",
          "Zero theme code modifications required",
        ],
      },
      panel2: {
        title: "Faster Store, Higher Sales",
        subtitle: "Conversions & Organic SEO Growth",
        description:
          "Create a smooth, frictionless shopping experience that keeps visitors engaged, lifts add-to-cart rates, and boosts SEO visibility.",
        badge: "Conversions & SEO",
        points: [
          "Optimized mobile and desktop shopping experience",
          "Smooth storefront navigation and instant page transitions",
          "Improved add-to-cart rate and session engagement",
          "Stronger Core Web Vitals for organic search rankings",
        ],
      },
    },
  },
  {
    id: "aivisionaudit",
    name: "AI Vision Audit",
    slug: "aivisionaudit",
    badge: "Store Audit & SEO",
    tagline: "Find out what's stopping your Shopify store from selling.",
    shortDescription:
      "Free Shopify store audit platform checking 258 SEO, speed, accessibility, and AI search signals—complete with prioritized Shopify fix steps and a Google-compliant JSON-LD schema generator & validator.",
    description:
      "AI Vision Audit is a precision Shopify store auditing and structured-data SaaS platform built for merchants, SEO leaders, agencies, and growth teams. Enter any store URL to run 258 on-page and technical checks covering Core Web Vitals, Google and AI search visibility (including ChatGPT Search), indexability, sitemaps, prioritized Shopify fix steps, and instant JSON-LD schema markup generation.",
    platform: "Web SaaS Platform",
    category: "Shopify Store Audit, SEO & Schema Platform",
    status: "live",
    statusText: "Live — Free Store Audit (No Admin Access Needed)",
    productWebsite: "https://www.aivisionaudit.com/",
    externalActionLabel: "Visit aivisionaudit.com",
    iconPath: "/images/aivisionaudit-icon.svg",
    showcaseImage: "/images/aivisionaudit-showcase.svg",
    keyFeatures: [
      "Free Shopify store audit — no credit card & no Shopify admin access needed",
      "258 on-page, Core Web Vitals, crawlability & technical SEO checks",
      "Checks Google & AI search visibility (including ChatGPT Search)",
      "Prioritized issue detection with step-by-step Shopify fix guides",
      "Instant Google-compliant JSON-LD schema markup generator & live validator",
      "Audit comparisons over time with PDF, Export & Share reports",
    ],
    detailedFeatures: [
      {
        title: "Speed, Visibility & Trust in One Report",
        description:
          "See in plain English what's slowing pages down on phones, what's hiding products from Google and ChatGPT search, and what's hurting accessibility or buyer trust.",
      },
      {
        title: "258 On-Page & Technical SEO Checks",
        description:
          "Audit Site Health, Crawled Pages, Indexability, and Desktop & Mobile Core Web Vitals (LCP, INP, CLS), plus sitemap and canonical diagnostics.",
      },
      {
        title: "Prioritized Issues & Step-by-Step Shopify Fixes",
        description:
          "Problems are ranked cleanly by importance (Errors, Warnings, Notices) with exact Shopify steps explaining where each issue lives and how to resolve it.",
      },
      {
        title: "Schema Markup & Rich Snippets Engine",
        description:
          "Generate and validate Google-compliant JSON-LD structured data for Products, FAQs, Organizations, Articles, and Local Businesses with a live syntax validator.",
      },
      {
        title: "Side-by-Side Audit Comparisons",
        description:
          "Rerun audits after deploying fixes to compare error reductions, Core Web Vitals gains, and Site Health improvements over time.",
      },
      {
        title: "Built for Merchants, Agencies & SEO Teams",
        description:
          "Export clean PDF and shareable audit reports without ever requiring risky store admin logins or theme edits.",
      },
    ],
    corePanels: {
      panel1: {
        title: "258 Precision Checks",
        subtitle: "SEO, Speed & AI Search Audits",
        description:
          "Uncover broken metadata, slow mobile Core Web Vitals, sitemap gaps, and AI crawler barriers in minutes with zero Shopify admin access.",
        badge: "Store Diagnostics",
        points: [
          "Site Health, Crawled Pages, Indexability & Core Web Vitals",
          "Google & AI Search visibility checks (including ChatGPT Search)",
          "Issues ordered by impact with clear Shopify fix guides",
          "Compare audits over time with PDF & shareable exports",
        ],
      },
      panel2: {
        title: "Structured Data Ready",
        subtitle: "JSON-LD Schema & Rich Snippets",
        description:
          "Generate and validate Google-compliant JSON-LD markup so search engines and AI assistants read your products accurately.",
        badge: "Schema & Rich Results",
        points: [
          "Instant JSON-LD generator for Products, FAQs & Organizations",
          "Support for Articles & Local Business structured data",
          "Live syntax & schema validator catching missing fields",
          "Eligibility checks for stars, price & stock rich snippets",
        ],
      },
    },
  },
];

export const valueProps = [
  {
    title: "Easy to Use",
    description: "Simple interfaces and straightforward setup designed to get you running in minutes without code.",
    icon: "Sliders",
  },
  {
    title: "Shopify Focused",
    description: "Built strictly around native Shopify standards, modern APIs, and checkout extensibility.",
    icon: "ShoppingBag",
  },
  {
    title: "Merchant First",
    description: "Practical features that solve real ecommerce hurdles, avoiding needless complexity and bloat.",
    icon: "HeartHandshake",
  },
  {
    title: "Thoughtful Design",
    description: "Clean, frictionless experiences crafted with care for both store operators and your shoppers.",
    icon: "Sparkles",
  },
];

export const philosophyPoints = [
  {
    number: "01",
    title: "Zero Bloat Architecture",
    description: "We don't inject heavy scripts that slow down store conversions. Our apps run lean and fast.",
  },
  {
    number: "02",
    title: "Native Shopify Alignment",
    description: "We build directly on Shopify's latest App Bridge, theme app extensions, and checkout extensions.",
  },
  {
    number: "03",
    title: "Reliability Over Hype",
    description: "No manufactured promises or gimmick features. Just solid, well-tested ecommerce utility that works.",
  },
];

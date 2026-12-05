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
    productWebsite: "https://saleloop.byteoperator.com",
    externalActionLabel: "Visit Site",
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

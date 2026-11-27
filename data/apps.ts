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
  shopifyStoreUrl?: string; // only populated once approved live
  productWebsite: string;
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
      "Increase order value and encourage repeat purchases with quantity discounts and subscriptions in one simple app.",
    description:
      "SaleLoop combines two essential revenue-generating mechanisms for Shopify merchants: tiered volume discounts that incentivize higher order quantities, and seamless recurring subscriptions that drive predictable monthly recurring revenue.",
    platform: "Shopify",
    category: "Ecommerce Conversion & Subscriptions",
    status: "in_review",
    statusText: "Submitted for Shopify App Store Review",
    productWebsite: "https://saleloop.byteoperator.com",
    keyFeatures: [
      "Percentage & fixed-amount quantity discounts",
      "Tiered volume pricing table widgets",
      "Subscribe & Save recurring purchase options",
      "Automatic discounts at Shopify Checkout",
      "Customer subscription management portal",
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

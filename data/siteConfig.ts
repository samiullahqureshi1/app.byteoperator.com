export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export const siteConfig = {
  name: "ByteOperator Apps",
  shortName: "ByteOperator",
  division: "Software Product Division",
  tagline: "Powerful Apps. Simpler Commerce.",
  description:
    "We build thoughtfully designed Shopify apps that help merchants grow revenue, simplify operations, and create better shopping experiences.",
  heroDescription:
    "Discover thoughtfully built Shopify applications designed to increase sales, improve customer experiences, and simplify your business.",
  url: "https://app.byteoperator.com",
  parentCompany: {
    name: "ByteOperator",
    url: "https://byteoperator.com",
    tagline: "Technology & Software Solutions",
  },
  contact: {
    supportEmail: "info@byteoperator.com",
    salesEmail: "info@byteoperator.com",
    email: "info@byteoperator.com",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Apps", href: "/apps" },
    { label: "About", href: "/about" },
    { label: "Support", href: "/support" },
  ] satisfies NavItem[],
  links: {
    primaryCTA: { label: "Contact Us", href: "mailto:info@byteoperator.com" },
    secondaryCTA: { label: "Visit ByteOperator", href: "https://byteoperator.com", isExternal: true },
    countlessOptionsInstallUrl: "https://apps.shopify.com/countless-options",
    speedifyAiInstallUrl: "https://apps.shopify.com/ai-page-speed-optimizer",
    collabixSite: "https://thecollabix.com/",
    replexEngineSite: "https://replexengine.com/",
    aiVisionAuditSite: "https://www.aivisionaudit.com/",
    privacy: "/privacy",
    terms: "/terms",
  },
  social: {
    github: "https://github.com/byteoperator",
    twitter: "https://twitter.com/byteoperator",
  },
};

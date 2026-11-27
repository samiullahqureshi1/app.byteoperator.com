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
    supportEmail: "support@byteoperator.com", // Configurable contact placeholder
    salesEmail: "sales@byteoperator.com",     // Configurable contact placeholder
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Apps", href: "/apps" },
    { label: "About", href: "/about" },
    { label: "Support", href: "/support" },
  ] satisfies NavItem[],
  links: {
    primaryCTA: { label: "Explore Apps", href: "/apps" },
    secondaryCTA: { label: "Visit ByteOperator", href: "https://byteoperator.com", isExternal: true },
    saleLoopSite: "https://saleloop.byteoperator.com",
    privacy: "/privacy",
    terms: "/terms",
  },
  social: {
    github: "https://github.com/byteoperator",
    twitter: "https://twitter.com/byteoperator",
  },
};

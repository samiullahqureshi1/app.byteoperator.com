import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/data/siteConfig";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Shopify Apps",
    "Ecommerce Software",
    "SaleLoop",
    "Countless Options",
    "SpeedifyAI",
    "Shopify Page Speed Optimizer",
    "Shopify SEO & Speed",
    "Collabix",
    "Replex Engine",
    "AI Vision Audit",
    "Shopify Store Audit",
    "Shopify JSON-LD Schema Generator",
    "AI Search SEO Audit",
    "Lead Email Automation",
    "Shopify Partners Lead Automation",
    "Agency Operations Software",
    "Proof of Work Time Tracking",
    "Shopify Product Options",
    "Shopify Paid Add-Ons",
    "Shopify Subscriptions",
    "Quantity Breaks",
    "Volume Discounts",
    "ByteOperator Apps",
    "Shopify App Store",
  ],
  authors: [{ name: "ByteOperator", url: siteConfig.parentCompany.url }],
  creator: "ByteOperator",
  publisher: "ByteOperator",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    parentOrganization: {
      "@type": "Organization",
      name: siteConfig.parentCompany.name,
      url: siteConfig.parentCompany.url,
    },
    sameAs: [siteConfig.social.github, siteConfig.social.twitter],
  };

  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body
        className="min-h-full flex flex-col text-[#050C1A]"
        suppressHydrationWarning
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

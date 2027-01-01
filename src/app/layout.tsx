import type { Metadata, Viewport } from "next";
import "@fontsource-variable/ibm-plex-sans";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { site } from "@/data/site";

const description =
  "Portfolio of Nwakor Uche, a full-stack software developer specialising in blockchain and Web3. Full-stack web applications, smart contracts, GenLayer, Stellar/Soroban and EVM systems.";

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: `${site.name} — ${site.title}`,
    template: `%s · ${site.name}`,
  },
  description,
  keywords: [
    "Nwakor Uche",
    "Full-Stack Developer",
    "Blockchain Developer",
    "Web3",
    "Solidity",
    "Smart Contracts",
    "GenLayer",
    "Stellar",
    "Soroban",
    "React",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.siteUrl,
    siteName: `${site.name} — Portfolio`,
    title: `${site.name} — ${site.title}`,
    description,
    emails: [site.email],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.title}`,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#16171a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.title,
    description: site.intro,
    email: `mailto:${site.email}`,
    url: site.siteUrl,
    sameAs: [site.github, ...(site.linkedin ? [site.linkedin] : [])],
    knowsAbout: [
      "Full-stack software development",
      "Smart contracts",
      "Blockchain application architecture",
      "GenLayer",
      "Stellar / Soroban",
      "EVM development",
    ],
  };

  return (
    <html lang="en">
      <body className="min-h-screen bg-ink text-paper antialiased">
        <a
          href="#main-content"
          className="focus-ring sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

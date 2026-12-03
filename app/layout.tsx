import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StructuredData } from "@/components/seo/StructuredData";
import CookieBanner from "@/components/CookieBanner";

import {
  organizationSchema,
  websiteSchema,
} from "@/lib/structuredData";

import { siteConfig } from "@/lib/siteConfig";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: "WebhostingKompas | De weg naar de juiste webhosting",
    template: "%s | WebhostingKompas",
  },

  description: siteConfig.description,

  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.owner, url: siteConfig.ownerUrl }],
  creator: siteConfig.owner,
  publisher: siteConfig.name,

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  icons: {
    icon: "/favicon.svg",
  },

  verification: {
    google: "_ZtxQaYJd3nD4pGcRuiCNTA7rwwH2g8EiH3UF4PAPpY",
  },

  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: siteConfig.name,
    images: [
      {
        url: "/images/og-webhostingkompas.png",
        width: 1200,
        height: 630,
        alt: "WebhostingKompas",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#142B45",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <a href="#hoofdinhoud" className="skip-link">
          Direct naar de inhoud
        </a>

        <Navbar />

        <main id="hoofdinhoud">
          {children}
        </main>

        <Footer />

        <CookieBanner />

        <StructuredData
          data={[organizationSchema, websiteSchema]}
        />
      </body>
    </html>
  );
}
